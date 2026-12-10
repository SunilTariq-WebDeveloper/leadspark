import json
from typing import Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db, row_to_dict
from app.core.security import verify_password, get_password_hash
from app.api.deps import get_current_user
from app.schemas.user import UserResponse, UserUpdate, ChangePassword

router = APIRouter()

@router.get("/me", response_model=UserResponse)
def get_user_profile(current_user: Dict[str, Any] = Depends(get_current_user)):
    """Fetches the currently authenticated user's profile."""
    # Ensure notification_preferences is parsed if string
    prefs = current_user.get("notification_preferences")
    if isinstance(prefs, str):
        try:
            current_user["notification_preferences"] = json.loads(prefs)
        except Exception:
            current_user["notification_preferences"] = {}
    return current_user

@router.put("/me", response_model=UserResponse)
def update_user_profile(
    payload: UserUpdate,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Updates user personal details, profile image, or notification preferences."""
    updates = []
    params: Dict[str, Any] = {"id": current_user["id"]}

    if payload.full_name is not None:
        updates.append("full_name = :full_name")
        params["full_name"] = payload.full_name.strip()

    if payload.profile_image is not None:
        updates.append("profile_image = :profile_image")
        params["profile_image"] = payload.profile_image

    if payload.notification_preferences is not None:
        updates.append("notification_preferences = :notif_prefs")
        params["notif_prefs"] = json.dumps(payload.notification_preferences)

    if updates:
        sql = f"UPDATE users SET {', '.join(updates)}, updated_at = CURRENT_TIMESTAMP WHERE id = :id"
        conn.execute(text(sql), params)

    # Re-fetch updated user
    updated_row = conn.execute(
        text("SELECT * FROM users WHERE id = :id"),
        {"id": current_user["id"]}
    ).first()
    
    updated_user = row_to_dict(updated_row)
    prefs = updated_user.get("notification_preferences")
    if isinstance(prefs, str):
        try:
            updated_user["notification_preferences"] = json.loads(prefs)
        except Exception:
            updated_user["notification_preferences"] = {}
            
    return updated_user

@router.put("/change-password")
def change_password(
    payload: ChangePassword,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Allows an authenticated user to change their account password."""
    if not verify_password(payload.current_password, current_user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect."
        )

    new_hash = get_password_hash(payload.new_password)
    conn.execute(
        text("UPDATE users SET password_hash = :pwd, updated_at = CURRENT_TIMESTAMP WHERE id = :id"),
        {"pwd": new_hash, "id": current_user["id"]}
    )
    
    # Log activity
    conn.execute(
        text("INSERT INTO activity_logs (user_id, action, details) VALUES (:uid, 'change_password', 'Password updated')"),
        {"uid": current_user["id"]}
    )
    
    return {"success": True, "message": "Password changed successfully."}

@router.delete("/me")
def delete_account(
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Permanently deletes the current user's account and associated data in cascading tables."""
    conn.execute(
        text("DELETE FROM users WHERE id = :id"),
        {"id": current_user["id"]}
    )
    return {"success": True, "message": "Your account has been deleted permanently."}
