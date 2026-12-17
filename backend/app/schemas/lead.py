from typing import Optional, List, Dict, Any
from datetime import datetime, date
from pydantic import BaseModel, Field

class LeadSearchParams(BaseModel):
    keyword: str = Field(..., min_length=2, max_length=150)
    country: str = Field(..., min_length=2, max_length=100)
    city: str = Field(..., min_length=2, max_length=100)
    category: Optional[str] = None
    min_rating: Optional[float] = Field(0.0, ge=0.0, le=5.0)
    max_results: Optional[int] = Field(20, ge=5, le=60)
    website_status: Optional[str] = "all"  # "all", "no_website", "has_website", "website_found", "website_unverified", "website_unreachable"
    phone_availability: Optional[str] = "all"  # "all", "available", "not_found"
    page_token: Optional[str] = None
    verify_urls: Optional[bool] = False
    provider: Optional[str] = "apify"

class LeadItem(BaseModel):
    id: Optional[int] = None
    user_id: Optional[int] = None
    place_id: str
    name: str
    category: Optional[str] = "Business"
    address: Optional[str] = None
    city: str
    country: str
    phone: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None
    website_status: str = "no_website_listed"  # "website_found", "no_website_listed", "website_unverified", "website_unreachable"
    is_verified_http: Optional[bool] = False
    verification_timestamp: Optional[datetime] = None
    rating: Optional[float] = 0.0
    review_count: Optional[int] = 0
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    google_maps_url: Optional[str] = None
    lead_score: int = 50
    status: Optional[str] = "New"
    is_favorite: Optional[bool] = False
    follow_up_date: Optional[date] = None
    notes: Optional[str] = None
    tags: Optional[List[str]] = []
    is_saved: Optional[bool] = False
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

class LeadSearchResponse(BaseModel):
    success: bool
    total: int
    keyword: str
    country: str
    city: str
    api_configured: bool
    message: Optional[str] = None
    leads: List[LeadItem]
    next_page_token: Optional[str] = None

class SaveLeadRequest(BaseModel):
    place_id: str
    name: str
    category: Optional[str] = "Business"
    address: Optional[str] = None
    city: str
    country: str
    phone: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None
    website_status: Optional[str] = "no_website_listed"
    rating: Optional[float] = 0.0
    review_count: Optional[int] = 0
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    google_maps_url: Optional[str] = None
    lead_score: Optional[int] = 50
    status: Optional[str] = "New"
    notes: Optional[str] = None
    tags: Optional[List[str]] = []

class UpdateLeadRequest(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None
    website_status: Optional[str] = None
    status: Optional[str] = None
    is_favorite: Optional[bool] = None
    follow_up_date: Optional[date] = None
    notes: Optional[str] = None
    tags: Optional[List[str]] = None

class BulkSaveRequest(BaseModel):
    leads: List[SaveLeadRequest]
