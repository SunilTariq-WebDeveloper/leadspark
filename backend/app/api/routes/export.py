from datetime import datetime
from typing import List, Dict, Any
from fastapi import APIRouter, Depends, Response
from pydantic import BaseModel
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db
from app.api.deps import get_current_user
from app.services.export_service import generate_leads_csv

router = APIRouter()

class ExportRequest(BaseModel):
    leads: List[Dict[str, Any]]
    filename_prefix: str = "leadspark_leads"

@router.post("/csv")
def export_leads_as_csv(
    payload: ExportRequest,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Exports provided leads into a high-compatibility UTF-8 CSV download."""
    csv_content = generate_leads_csv(payload.leads)
    
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    clean_prefix = payload.filename_prefix.strip().replace(" ", "_")
    filename = f"{clean_prefix}_{timestamp}.csv"

    # Log export in activity_logs
    conn.execute(
        text("INSERT INTO activity_logs (user_id, action, details) VALUES (:uid, 'export_csv', :det)"),
        {"uid": current_user["id"], "det": f"Exported {len(payload.leads)} leads as CSV ({filename})"}
    )

    return Response(
        content=csv_content.encode("utf-8-sig"),
        media_type="text/csv; charset=utf-8",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "Access-Control-Expose-Headers": "Content-Disposition"
        }
    )
