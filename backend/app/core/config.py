import os
from typing import Optional
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "LeadSpark"
    API_V1_STR: str = "/api"
    SECRET_KEY: str = "leadspark-super-secret-jwt-key-minimum-32-characters"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours

    # MySQL Database Settings (XAMPP Default)
    DATABASE_URL: str = "mysql+pymysql://root:@localhost:3306/leadspark_db"
    DB_HOST: str = "localhost"
    DB_PORT: int = 3306
    DB_USER: str = "root"
    DB_PASSWORD: str = ""
    DB_NAME: str = "leadspark_db"

    # Google Maps Platform (Google Places API & Geocoding API)
    GOOGLE_MAPS_API_KEY: Optional[str] = ""
    APIFY_TOKEN: str = ""

    # Google Gemini API Key (Google AI Studio)
    GEMINI_API_KEY: Optional[str] = ""

    # SMTP Settings
    SMTP_SERVER: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USERNAME: Optional[str] = ""
    SMTP_PASSWORD: Optional[str] = ""
    SMTP_FROM_EMAIL: str = "noreply@leadspark.com"
    SMTP_FROM_NAME: str = "LeadSpark"
    SMTP_TLS: bool = True

    # Development Mode: Allows OTP logging in local dev
    DEV_MODE: bool = True

    model_config = SettingsConfigDict(
        env_file=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), ".env"),
        extra="ignore"
    )

settings = Settings()
