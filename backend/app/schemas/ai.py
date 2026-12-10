from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field

class LeadAnalysisRequest(BaseModel):
    name: str
    category: str
    city: str
    country: str
    address: Optional[str] = None
    has_website: bool = False
    website: Optional[str] = None
    rating: Optional[float] = 0.0
    total_reviews: Optional[int] = 0
    phone: Optional[str] = None

class LeadAnalysisResponse(BaseModel):
    lead_score: int
    business_summary: str
    potential_requirements: List[str]
    target_audience: str
    growth_opportunities: List[str]
    suggested_website_type: str

class OutreachRequest(BaseModel):
    channel: str = Field("email", description="email, whatsapp, facebook, instagram")
    lead_name: str
    category: str
    city: str
    country: str
    contact_person: Optional[str] = None
    has_website: bool = False
    custom_pitch_focus: Optional[str] = None

class OutreachResponse(BaseModel):
    channel: str
    subject: Optional[str] = None
    message: str

class SuggestionsRequest(BaseModel):
    keyword: str
    category: Optional[str] = None

class SuggestionsResponse(BaseModel):
    suggestions: List[str]
    profitable_niches: List[Dict[str, Any]]

class AIChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str

class AIChatRequest(BaseModel):
    message: str
    history: Optional[List[AIChatMessage]] = []
    lead_context: Optional[Dict[str, Any]] = None

class AIChatResponse(BaseModel):
    reply: str

