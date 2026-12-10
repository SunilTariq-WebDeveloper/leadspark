from datetime import datetime
from pydantic import BaseModel

class SearchHistoryResponse(BaseModel):
    id: int
    keyword: str
    country: str
    city: str
    results_count: int
    created_at: datetime

    class Config:
        from_attributes = True

