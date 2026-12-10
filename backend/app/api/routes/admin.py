from typing import List, Dict, Any, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from pydantic import BaseModel, Field
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db, row_to_dict, rows_to_dict_list
from app.api.deps import get_current_admin

router = APIRouter()

class UserStatusUpdate(BaseModel):
    is_active: bool

class AdminTicketReply(BaseModel):
    message: str = Field(..., min_length=1)
    status: Optional[str] = "In Progress"  # 'Open', 'In Progress', 'Resolved', 'Closed'

@router.get("/stats")
def get_admin_dashboard_stats(
    conn: Connection = Depends(get_db),
    admin: Dict[str, Any] = Depends(get_current_admin)
):
    """Platform-wide statistics for administrators."""
    total_users = conn.execute(text("SELECT COUNT(*) FROM users")).scalar() or 0
    active_users = conn.execute(text("SELECT COUNT(*) FROM users WHERE is_active = TRUE")).scalar() or 0
    total_leads = conn.execute(text("SELECT COUNT(*) FROM leads")).scalar() or 0
    total_searches = conn.execute(text("SELECT COUNT(*) FROM searches")).scalar() or 0
    open_tickets = conn.execute(text("SELECT COUNT(*) FROM support_tickets WHERE status IN ('Open', 'In Progress')")).scalar() or 0
    total_tickets = conn.execute(text("SELECT COUNT(*) FROM support_tickets")).scalar() or 0

    return {
        "total_users": total_users,
        "active_users": active_users,
        "total_leads_saved": total_leads,
        "total_searches_performed": total_searches,
        "open_tickets": open_tickets,
        "total_tickets": total_tickets
    }

@router.get("/users")
def get_all_users(
    search: Optional[str] = None,
    conn: Connection = Depends(get_db),
    admin: Dict[str, Any] = Depends(get_current_admin)
):
    """Lists all registered users along with their activity metrics."""
    where = ""
    params = {}
    if search and search.strip():
        where = "WHERE (u.full_name LIKE :q OR u.email LIKE :q)"
        params["q"] = f"%{search.strip()}%"

    sql = f"""
        SELECT 
            u.id, u.full_name, u.email, u.role, u.is_verified, u.is_active, u.created_at,
            (SELECT COUNT(*) FROM leads WHERE user_id = u.id) as saved_leads_count,
            (SELECT COUNT(*) FROM searches WHERE user_id = u.id) as searches_count,
            (SELECT COUNT(*) FROM support_tickets WHERE user_id = u.id) as tickets_count
        FROM users u
        {where}
        ORDER BY u.id DESC
    """
    rows = conn.execute(text(sql), params).fetchall()
    return rows_to_dict_list(rows)

@router.put("/users/{user_id}/status")
def toggle_user_status(
    user_id: int,
    payload: UserStatusUpdate,
    conn: Connection = Depends(get_db),
    admin: Dict[str, Any] = Depends(get_current_admin)
):
    """Activates or suspends a user account."""
    if user_id == admin["id"]:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="You cannot deactivate your own admin account.")

    conn.execute(
        text("UPDATE users SET is_active = :status, updated_at = CURRENT_TIMESTAMP WHERE id = :id"),
        {"status": payload.is_active, "id": user_id}
    )

    action_label = "activate_user" if payload.is_active else "suspend_user"
    conn.execute(
        text("INSERT INTO activity_logs (user_id, action, details) VALUES (:aid, :act, :det)"),
        {"aid": admin["id"], "act": action_label, "det": f"Admin {admin['email']} updated user {user_id} active state to {payload.is_active}"}
    )

    return {"success": True, "message": f"User status updated to {'Active' if payload.is_active else 'Suspended'}."}

@router.get("/tickets")
def get_all_support_tickets(
    status_filter: Optional[str] = Query(None, alias="status"),
    conn: Connection = Depends(get_db),
    admin: Dict[str, Any] = Depends(get_current_admin)
):
    """Lists all platform support tickets with user details."""
    where = ""
    params = {}
    if status_filter and status_filter.lower() != "all":
        where = "WHERE st.status = :status"
        params["status"] = status_filter

    sql = f"""
        SELECT 
            st.*, u.full_name as user_name, u.email as user_email,
            (SELECT COUNT(*) FROM support_messages WHERE ticket_id = st.id) as message_count
        FROM support_tickets st
        JOIN users u ON st.user_id = u.id
        {where}
        ORDER BY st.updated_at DESC
    """
    rows = conn.execute(text(sql), params).fetchall()
    return rows_to_dict_list(rows)

@router.get("/tickets/{ticket_id}")
def get_admin_ticket_details(
    ticket_id: int,
    conn: Connection = Depends(get_db),
    admin: Dict[str, Any] = Depends(get_current_admin)
):
    """Fetches full ticket details and thread for administration."""
    ticket_row = conn.execute(
        text("""
            SELECT st.*, u.full_name as user_name, u.email as user_email
            FROM support_tickets st
            JOIN users u ON st.user_id = u.id
            WHERE st.id = :id
        """),
        {"id": ticket_id}
    ).first()

    if not ticket_row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found.")

    msg_rows = conn.execute(
        text("""
            SELECT sm.*, u.full_name as sender_name, u.role as sender_user_role
            FROM support_messages sm
            JOIN users u ON sm.sender_id = u.id
            WHERE sm.ticket_id = :tid
            ORDER BY sm.id ASC
        """),
        {"tid": ticket_id}
    ).fetchall()

    return {
        "ticket": row_to_dict(ticket_row),
        "messages": rows_to_dict_list(msg_rows)
    }

@router.post("/tickets/{ticket_id}/reply")
def admin_reply_to_ticket(
    ticket_id: int,
    payload: AdminTicketReply,
    conn: Connection = Depends(get_db),
    admin: Dict[str, Any] = Depends(get_current_admin)
):
    """Admin responds to a customer ticket and updates its status."""
    ticket = conn.execute(
        text("SELECT id FROM support_tickets WHERE id = :id"),
        {"id": ticket_id}
    ).first()

    if not ticket:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found.")

    conn.execute(
        text("""
            INSERT INTO support_messages (ticket_id, sender_id, sender_role, message)
            VALUES (:tid, :aid, 'admin', :msg)
        """),
        {"tid": ticket_id, "aid": admin["id"], "msg": payload.message.strip()}
    )

    if payload.status:
        conn.execute(
            text("UPDATE support_tickets SET status = :st, updated_at = CURRENT_TIMESTAMP WHERE id = :id"),
            {"st": payload.status, "id": ticket_id}
        )

    return {"success": True, "message": "Admin reply sent and ticket status updated."}

@router.get("/activity")
def get_platform_activity_logs(
    limit: int = 50,
    conn: Connection = Depends(get_db),
    admin: Dict[str, Any] = Depends(get_current_admin)
):
    """Retrieves audit activity logs."""
    rows = conn.execute(
        text("""
            SELECT al.*, u.email as user_email 
            FROM activity_logs al
            LEFT JOIN users u ON al.user_id = u.id
            ORDER BY al.id DESC
            LIMIT :limit
        """),
        {"limit": limit}
    ).fetchall()
    return rows_to_dict_list(rows)
