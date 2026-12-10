import smtplib
import logging
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from app.core.config import settings

logger = logging.getLogger(__name__)

def get_otp_email_html(otp_code: str, title: str, subtitle: str) -> str:
    """Generates a professional white-and-blue HTML email for OTP codes."""
    return f"""
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>{title}</title>
        <style>
            body {{
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                background-color: #F8FAFC;
                color: #0F172A;
                margin: 0;
                padding: 40px 20px;
            }}
            .card {{
                max-width: 480px;
                margin: 0 auto;
                background-color: #FFFFFF;
                border-radius: 12px;
                border: 1px solid #E2E8F0;
                padding: 36px 32px;
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
            }}
            .logo {{
                font-size: 22px;
                font-weight: 700;
                color: #2563EB;
                margin-bottom: 24px;
                display: flex;
                align-items: center;
                gap: 8px;
            }}
            .title {{
                font-size: 20px;
                font-weight: 600;
                color: #0F172A;
                margin-bottom: 8px;
            }}
            .desc {{
                font-size: 14px;
                color: #64748B;
                line-height: 1.5;
                margin-bottom: 24px;
            }}
            .otp-container {{
                background-color: #EFF6FF;
                border: 1px solid #BFDBFE;
                border-radius: 8px;
                padding: 18px;
                text-align: center;
                margin-bottom: 24px;
            }}
            .otp-code {{
                font-size: 32px;
                font-weight: 700;
                letter-spacing: 6px;
                color: #2563EB;
            }}
            .footer {{
                font-size: 12px;
                color: #94A3B8;
                border-top: 1px solid #E2E8F0;
                padding-top: 18px;
                margin-top: 24px;
                text-align: center;
            }}
        </style>
    </head>
    <body>
        <div class="card">
            <div class="logo">⚡ LeadSpark</div>
            <div class="title">{title}</div>
            <div class="desc">{subtitle} This code will expire in 10 minutes. If you did not make this request, please ignore this email.</div>
            <div class="otp-container">
                <div class="otp-code">{otp_code}</div>
            </div>
            <div class="desc">Enter this code into your LeadSpark verification window to complete the process.</div>
            <div class="footer">
                &copy; LeadSpark Platform. All rights reserved.<br>
                Empowering businesses with precision lead discovery.
            </div>
        </div>
    </body>
    </html>
    """

def send_smtp_email(to_email: str, subject: str, html_content: str, reply_to: str = None) -> bool:
    """
    Sends an email using Python's standard smtplib.
    If SMTP credentials are not configured and DEV_MODE is True,
    it logs the email to console and returns True for local testing.
    """
    has_smtp_creds = bool(settings.SMTP_USERNAME and settings.SMTP_PASSWORD)
    
    if not has_smtp_creds:
        if settings.DEV_MODE:
            logger.info(
                f"[DEV MODE - SMTP NOT CONFIGURED] Email to: {to_email} | Subject: '{subject}'"
            )
            return True
        else:
            logger.error("SMTP credentials are not configured in .env")
            return False

    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"] = f"{settings.SMTP_FROM_NAME} <{settings.SMTP_FROM_EMAIL}>"
        msg["To"] = to_email
        if reply_to:
            msg["Reply-To"] = reply_to

        part = MIMEText(html_content, "html")
        msg.attach(part)

        if settings.SMTP_PORT == 465:
            with smtplib.SMTP_SSL(settings.SMTP_SERVER, settings.SMTP_PORT, timeout=15) as server:
                server.login(settings.SMTP_USERNAME, settings.SMTP_PASSWORD)
                server.sendmail(settings.SMTP_FROM_EMAIL, to_email, msg.as_string())
        else:
            with smtplib.SMTP(settings.SMTP_SERVER, settings.SMTP_PORT, timeout=15) as server:
                if settings.SMTP_TLS:
                    server.starttls()
                server.login(settings.SMTP_USERNAME, settings.SMTP_PASSWORD)
                server.sendmail(settings.SMTP_FROM_EMAIL, to_email, msg.as_string())

        logger.info(f"Email successfully sent to {to_email}")
        return True
    except Exception as e:
        logger.error(f"Failed to send email to {to_email}: {e}")
        if settings.DEV_MODE:
            logger.warning("[DEV MODE] Bypassing SMTP error for local development.")
            return True
        return False

def send_verification_otp_email(to_email: str, otp_code: str) -> bool:
    """Sends OTP for email registration verification."""
    title = "Verify Your Email Address"
    subtitle = "Thank you for creating an account with LeadSpark. Use the verification code below to verify your email address."
    html = get_otp_email_html(otp_code, title, subtitle)
    return send_smtp_email(to_email, "Verify your LeadSpark Account", html)

def send_password_reset_otp_email(to_email: str, otp_code: str) -> bool:
    """Sends OTP for password reset."""
    title = "Reset Your Password"
    subtitle = "We received a request to reset your LeadSpark account password. Use the verification code below to proceed."
    html = get_otp_email_html(otp_code, title, subtitle)
    return send_smtp_email(to_email, "Reset your LeadSpark Password", html)

def send_password_reset_confirmation_email(to_email: str) -> bool:
    """Sends confirmation email after password has been successfully updated."""
    html = f"""
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Password Reset Confirmation</title>
        <style>
            body {{
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                background-color: #F8FAFC;
                color: #0F172A;
                margin: 0;
                padding: 40px 20px;
            }}
            .card {{
                max-width: 480px;
                margin: 0 auto;
                background-color: #FFFFFF;
                border-radius: 12px;
                border: 1px solid #E2E8F0;
                padding: 36px 32px;
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
            }}
            .logo {{
                font-size: 22px;
                font-weight: 700;
                color: #2563EB;
                margin-bottom: 24px;
            }}
            .title {{
                font-size: 20px;
                font-weight: 600;
                color: #0F172A;
                margin-bottom: 8px;
            }}
            .desc {{
                font-size: 14px;
                color: #64748B;
                line-height: 1.5;
                margin-bottom: 16px;
            }}
            .alert-box {{
                background-color: #F0FDF4;
                border: 1px solid #BBF7D0;
                border-radius: 8px;
                padding: 14px;
                color: #166534;
                font-size: 13px;
                font-weight: 500;
                margin-bottom: 20px;
            }}
            .footer {{
                font-size: 12px;
                color: #94A3B8;
                border-top: 1px solid #E2E8F0;
                padding-top: 18px;
                margin-top: 24px;
                text-align: center;
            }}
        </style>
    </head>
    <body>
        <div class="card">
            <div class="logo">⚡ LeadSpark</div>
            <div class="title">Password Changed Successfully</div>
            <div class="alert-box">✓ Your password has been successfully updated.</div>
            <div class="desc">Your LeadSpark account password was changed recently. You can now use your new password to sign in.</div>
            <div class="desc">If you did not perform this change, please contact support immediately at support@leadspark.com to secure your account.</div>
            <div class="footer">
                &copy; LeadSpark Platform. All rights reserved.<br>
                Empowering businesses with precision lead discovery.
            </div>
        </div>
    </body>
    </html>
    """
    return send_smtp_email(to_email, "Your LeadSpark Password Has Been Reset", html)
