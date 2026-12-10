import logging
from datetime import datetime, timedelta, timezone
from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db, row_to_dict
from app.core.security import (
    verify_password,
    get_password_hash,
    create_access_token,
    generate_otp
)
from app.core.email import (
    send_verification_otp_email,
    send_password_reset_otp_email,
    send_password_reset_confirmation_email
)
from app.core.config import settings
from app.schemas.auth import (
    UserRegister,
    VerifyOTP,
    ResendOTP,
    UserLogin,
    ForgotPassword,
    VerifyResetOTP,
    ResetPassword,
    Token
)

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/register", status_code=status.HTTP_201_CREATED)
def register_user(payload: UserRegister, conn: Connection = Depends(get_db)):
    """Registers a new user and dispatches an email OTP for verification using SQL queries."""
    email = payload.email.lower().strip()
    
    # Check existing user
    user_row = conn.execute(
        text("SELECT id, is_verified FROM users WHERE email = :email"),
        {"email": email}
    ).first()
    
    if user_row and user_row.is_verified:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists. Please log in."
        )

    hashed_pwd = get_password_hash(payload.password)

    if user_row and not user_row.is_verified:
        # Update existing unverified user
        conn.execute(
            text("""
                UPDATE users 
                SET full_name = :name, password_hash = :pwd, updated_at = CURRENT_TIMESTAMP
                WHERE id = :id
            """),
            {"name": payload.full_name.strip(), "pwd": hashed_pwd, "id": user_row.id}
        )
        user_id = user_row.id
    else:
        # Insert new user
        result = conn.execute(
            text("""
                INSERT INTO users (full_name, email, password_hash, role, is_verified, is_active)
                VALUES (:name, :email, :pwd, 'user', FALSE, TRUE)
            """),
            {"name": payload.full_name.strip(), "email": email, "pwd": hashed_pwd}
        )
        user_id = result.lastrowid

    # Invalidate previous unused registration OTPs for this email
    conn.execute(
        text("DELETE FROM otp_verifications WHERE user_email = :email AND purpose = 'register'"),
        {"email": email}
    )

    # Generate 6-digit OTP
    otp_code = generate_otp(6)
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=10)

    conn.execute(
        text("""
            INSERT INTO otp_verifications (user_email, otp_code, purpose, attempts, max_attempts, expires_at, is_used)
            VALUES (:email, :otp, 'register', 0, 5, :exp, FALSE)
        """),
        {"email": email, "otp": otp_code, "exp": expires_at}
    )

    # Send verification email via SMTP
    send_verification_otp_email(email, otp_code)

    resp = {
        "success": True,
        "message": f"Verification code sent to {email}.",
        "email": email
    }
    if settings.DEV_MODE:
        resp["dev_otp"] = otp_code
    return resp

@router.post("/verify-otp", response_model=Token)
def verify_registration_otp(payload: VerifyOTP, conn: Connection = Depends(get_db)):
    """Verifies user registration OTP and issues an authentication token."""
    email = payload.email.lower().strip()
    
    user_row = conn.execute(
        text("SELECT * FROM users WHERE email = :email"),
        {"email": email}
    ).first()
    user = row_to_dict(user_row)

    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")

    otp_row = conn.execute(
        text("""
            SELECT * FROM otp_verifications 
            WHERE user_email = :email AND purpose = 'register' AND is_used = FALSE
            ORDER BY id DESC LIMIT 1
        """),
        {"email": email}
    ).first()
    otp_entry = row_to_dict(otp_row)

    if not otp_entry:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired verification code."
        )

    # Check attempt threshold
    if otp_entry.get("attempts", 0) >= otp_entry.get("max_attempts", 5):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Too many failed attempts. Please request a new verification code."
        )

    # Check expiration
    now = datetime.now(timezone.utc)
    otp_exp = otp_entry["expires_at"]
    if otp_exp.tzinfo is None:
        otp_exp = otp_exp.replace(tzinfo=timezone.utc)

    if otp_exp < now:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Verification code has expired. Please request a new one."
        )

    # Verify code match
    if otp_entry["otp_code"] != payload.otp_code.strip():
        conn.execute(
            text("UPDATE otp_verifications SET attempts = attempts + 1 WHERE id = :id"),
            {"id": otp_entry["id"]}
        )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect verification code."
        )

    # Mark OTP used and verify user
    conn.execute(
        text("UPDATE otp_verifications SET is_used = TRUE WHERE id = :id"),
        {"id": otp_entry["id"]}
    )
    conn.execute(
        text("UPDATE users SET is_verified = TRUE, updated_at = CURRENT_TIMESTAMP WHERE id = :id"),
        {"id": user["id"]}
    )

    # Activity log
    conn.execute(
        text("INSERT INTO activity_logs (user_id, action, details) VALUES (:uid, 'verify_email', 'Email verified via OTP')"),
        {"uid": user["id"]}
    )

    token = create_access_token(user["id"])
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "full_name": user["full_name"],
            "email": user["email"],
            "role": user.get("role", "user"),
            "is_verified": True,
            "profile_image": user.get("profile_image")
        }
    }

@router.post("/resend-otp")
def resend_verification_otp(payload: ResendOTP, conn: Connection = Depends(get_db)):
    """Resends a fresh OTP code with expiration check and rate limiting."""
    email = payload.email.lower().strip()

    user_row = conn.execute(
        text("SELECT id, is_verified FROM users WHERE email = :email"),
        {"email": email}
    ).first()
    
    if not user_row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Account not found.")

    if payload.purpose == "register" and user_row.is_verified:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Account is already verified. Please sign in."
        )

    # Check cooldown (60 seconds)
    recent_otp = conn.execute(
        text("""
            SELECT created_at FROM otp_verifications 
            WHERE user_email = :email AND purpose = :purpose
            ORDER BY id DESC LIMIT 1
        """),
        {"email": email, "purpose": payload.purpose}
    ).first()

    if recent_otp and recent_otp.created_at:
        created_at = recent_otp.created_at
        if created_at.tzinfo is None:
            created_at = created_at.replace(tzinfo=timezone.utc)
        elapsed = (datetime.now(timezone.utc) - created_at).total_seconds()
        if elapsed < 45:
            remaining = int(45 - elapsed)
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=f"Please wait {remaining} seconds before requesting another code."
            )

    otp_code = generate_otp(6)
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=10)

    # Invalidate previous unused OTPs
    conn.execute(
        text("UPDATE otp_verifications SET is_used = TRUE WHERE user_email = :email AND purpose = :purpose"),
        {"email": email, "purpose": payload.purpose}
    )

    conn.execute(
        text("""
            INSERT INTO otp_verifications (user_email, otp_code, purpose, attempts, max_attempts, expires_at, is_used)
            VALUES (:email, :otp, :purpose, 0, 5, :exp, FALSE)
        """),
        {"email": email, "otp": otp_code, "purpose": payload.purpose, "exp": expires_at}
    )

    if payload.purpose == "reset_password":
        send_password_reset_otp_email(email, otp_code)
    else:
        send_verification_otp_email(email, otp_code)

    resp = {
        "success": True,
        "message": f"A new verification code has been dispatched to {email}."
    }
    if settings.DEV_MODE:
        resp["dev_otp"] = otp_code
    return resp

@router.post("/login", response_model=Token)
def login(payload: UserLogin, request: Request, conn: Connection = Depends(get_db)):
    """Authenticates credentials using SQL queries and returns a session token."""
    email = payload.email.lower().strip()
    
    user_row = conn.execute(
        text("SELECT * FROM users WHERE email = :email"),
        {"email": email}
    ).first()
    user = row_to_dict(user_row)

    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password."
        )

    if not user.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account has been deactivated. Please contact support."
        )

    if not user.get("is_verified", False):
        # Generate new verification OTP
        otp_code = generate_otp(6)
        expires_at = datetime.now(timezone.utc) + timedelta(minutes=10)
        conn.execute(
            text("""
                INSERT INTO otp_verifications (user_email, otp_code, purpose, attempts, max_attempts, expires_at, is_used)
                VALUES (:email, :otp, 'register', 0, 5, :exp, FALSE)
            """),
            {"email": email, "otp": otp_code, "exp": expires_at}
        )
        send_verification_otp_email(email, otp_code)

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your email is not verified yet. A new verification OTP was sent to your email."
        )

    # Activity log
    ip = request.client.host if request.client else None
    conn.execute(
        text("INSERT INTO activity_logs (user_id, action, details, ip_address) VALUES (:uid, 'login', 'User logged in', :ip)"),
        {"uid": user["id"], "ip": ip}
    )

    token = create_access_token(user["id"])
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "full_name": user["full_name"],
            "email": user["email"],
            "role": user.get("role", "user"),
            "is_verified": user["is_verified"],
            "profile_image": user.get("profile_image")
        }
    }

@router.post("/forgot-password")
def forgot_password(payload: ForgotPassword, conn: Connection = Depends(get_db)):
    """Initiates password reset by issuing an OTP code."""
    email = payload.email.lower().strip()
    
    user_row = conn.execute(
        text("SELECT id FROM users WHERE email = :email"),
        {"email": email}
    ).first()

    if not user_row:
        return {
            "success": True,
            "message": "If an account exists with this email, a reset code has been sent."
        }

    otp_code = generate_otp(6)
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=10)

    conn.execute(
        text("DELETE FROM otp_verifications WHERE user_email = :email AND purpose = 'reset_password'"),
        {"email": email}
    )

    conn.execute(
        text("""
            INSERT INTO otp_verifications (user_email, otp_code, purpose, attempts, max_attempts, expires_at, is_used)
            VALUES (:email, :otp, 'reset_password', 0, 5, :exp, FALSE)
        """),
        {"email": email, "otp": otp_code, "exp": expires_at}
    )

    send_password_reset_otp_email(email, otp_code)

    resp = {
        "success": True,
        "message": f"Password reset code has been sent to {email}."
    }
    if settings.DEV_MODE:
        resp["dev_otp"] = otp_code
    return resp

@router.post("/verify-reset-otp")
def verify_reset_otp(payload: VerifyResetOTP, conn: Connection = Depends(get_db)):
    """Validates the password reset OTP before setting a new password."""
    email = payload.email.lower().strip()
    
    otp_row = conn.execute(
        text("""
            SELECT * FROM otp_verifications 
            WHERE user_email = :email AND purpose = 'reset_password' AND is_used = FALSE
            ORDER BY id DESC LIMIT 1
        """),
        {"email": email}
    ).first()
    otp_entry = row_to_dict(otp_row)

    if not otp_entry:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired reset code."
        )

    now = datetime.now(timezone.utc)
    otp_exp = otp_entry["expires_at"]
    if otp_exp.tzinfo is None:
        otp_exp = otp_exp.replace(tzinfo=timezone.utc)

    if otp_exp < now:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Reset code has expired. Please request a new one."
        )

    if otp_entry["otp_code"] != payload.otp_code.strip():
        conn.execute(
            text("UPDATE otp_verifications SET attempts = attempts + 1 WHERE id = :id"),
            {"id": otp_entry["id"]}
        )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect reset code."
        )

    return {"success": True, "message": "Code verified. Please set your new password."}

@router.post("/reset-password")
def reset_password(payload: ResetPassword, conn: Connection = Depends(get_db)):
    """Updates user password following successful OTP verification."""
    email = payload.email.lower().strip()
    
    otp_row = conn.execute(
        text("""
            SELECT * FROM otp_verifications 
            WHERE user_email = :email AND purpose = 'reset_password' AND is_used = FALSE
            ORDER BY id DESC LIMIT 1
        """),
        {"email": email}
    ).first()
    otp_entry = row_to_dict(otp_row)

    if not otp_entry or otp_entry["otp_code"] != payload.otp_code.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired reset code."
        )

    hashed_pwd = get_password_hash(payload.new_password)

    conn.execute(
        text("UPDATE users SET password_hash = :pwd, updated_at = CURRENT_TIMESTAMP WHERE email = :email"),
        {"pwd": hashed_pwd, "email": email}
    )
    conn.execute(
        text("UPDATE otp_verifications SET is_used = TRUE WHERE id = :id"),
        {"id": otp_entry["id"]}
    )

    send_password_reset_confirmation_email(email)

    return {"success": True, "message": "Password successfully reset. You may now log in."}

@router.post("/logout")
def logout():
    """Client handles clearing token from storage."""
    return {"success": True, "message": "Successfully logged out."}
