from typing import Optional, Dict, Any
from datetime import datetime
from pydantic import BaseModel, EmailStr, Field, field_validator

class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    role: str = "user"
    is_verified: bool
    is_active: bool
    profile_image: Optional[str] = None
    notification_preferences: Optional[Dict[str, Any]] = None
    created_at: Optional[datetime] = None

class UserUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=150)
    profile_image: Optional[str] = None
    notification_preferences: Optional[Dict[str, Any]] = None

class ChangePassword(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=6, max_length=100)
    confirm_password: str

    @field_validator("confirm_password")
    @classmethod
    def passwords_match(cls, v, info):
        if "new_password" in info.data and v != info.data["new_password"]:
            raise ValueError("New passwords do not match")
        return v
