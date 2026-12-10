from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db, rows_to_dict_list
from app.api.deps import get_current_user

router = APIRouter()

@router.get("")
def get_user_search_history(
    limit: int = 50,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Retrieves previous lead searches made by the authenticated user from MySQL."""
    rows = conn.execute(
        text("""
            SELECT id, keyword, country, city, category, results_count, created_at 
            FROM searches 
            WHERE user_id = :uid 
            ORDER BY id DESC LIMIT :limit
        """),
        {"uid": current_user["id"], "limit": limit}
    ).fetchall()
    return rows_to_dict_list(rows)

@router.delete("/{history_id}")
def delete_search_history_entry(
    history_id: int,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Deletes a specific search history entry."""
    entry = conn.execute(
        text("SELECT id FROM searches WHERE id = :id AND user_id = :uid"),
        {"id": history_id, "uid": current_user["id"]}
    ).first()

    if not entry:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="History entry not found.")

    conn.execute(
        text("DELETE FROM searches WHERE id = :id AND user_id = :uid"),
        {"id": history_id, "uid": current_user["id"]}
    )
    return {"success": True, "message": "Search record removed."}

@router.delete("")
def clear_all_history(
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Clears all search history records for the current user."""
    conn.execute(
        text("DELETE FROM searches WHERE user_id = :uid"),
        {"uid": current_user["id"]}
    )
    return {"success": True, "message": "All search history cleared."}
