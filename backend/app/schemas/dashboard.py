from typing import List, Dict, Any, Optional
from pydantic import BaseModel

class DashboardStats(BaseModel):
    total_leads_found: int = 0
    leads_without_websites: int = 0
    leads_with_websites: int = 0
    verified_websites: int = 0
    unverified_websites: int = 0
    total_searches: int = 0
    total_saved_leads: int = 0
    exported_leads: int = 0

class MonthlyActivity(BaseModel):
    month: str
    searches: int = 0
    leads_found: int = 0
    no_website_count: int = 0

class DashboardAnalyticsResponse(BaseModel):
    stats: DashboardStats
    monthly_activity: List[MonthlyActivity]
    recent_searches: List[Dict[str, Any]]
    recent_leads: List[Dict[str, Any]]
