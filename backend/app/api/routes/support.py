import secrets
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db, row_to_dict, rows_to_dict_list
from app.api.deps import get_current_user

router = APIRouter()

class TicketCreate(BaseModel):
    subject: str = Field(..., min_length=3, max_length=255)
    category: str = Field("General", min_length=2, max_length=100)
    priority: str = Field("Medium", description="Low, Medium, High, Urgent")
    message: str = Field(..., min_length=5)

class TicketMessageCreate(BaseModel):
    message: str = Field(..., min_length=1)

class ContactFormCreate(BaseModel):
    name: str = Field(..., min_length=2)
    email: str = Field(...)
    subject: str = Field(..., min_length=3)
    category: str = Field("Inquiry")
    message: str = Field(..., min_length=5)

@router.post("/tickets", status_code=status.HTTP_201_CREATED)
def create_support_ticket(
    payload: TicketCreate,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Creates a new support ticket and initial message in MySQL."""
    # Generate unique ticket code e.g. TK-89241
    code = f"TK-{secrets.randbelow(90000) + 10000}"

    ticket_res = conn.execute(
        text("""
            INSERT INTO support_tickets (ticket_code, user_id, subject, category, priority, status)
            VALUES (:code, :uid, :subj, :cat, :prio, 'Open')
        """),
        {
            "code": code,
            "uid": current_user["id"],
            "subj": payload.subject.strip(),
            "cat": payload.category.strip(),
            "prio": payload.priority
        }
    )
    ticket_id = ticket_res.lastrowid

    # Insert initial message
    conn.execute(
        text("""
            INSERT INTO support_messages (ticket_id, sender_id, sender_role, message)
            VALUES (:tid, :uid, 'user', :msg)
        """),
        {
            "tid": ticket_id,
            "uid": current_user["id"],
            "msg": payload.message.strip()
        }
    )

    row = conn.execute(
        text("SELECT * FROM support_tickets WHERE id = :id"),
        {"id": ticket_id}
    ).first()
    return row_to_dict(row)

@router.get("/tickets")
def get_user_tickets(
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Retrieves all support tickets submitted by the authenticated user."""
    rows = conn.execute(
        text("""
            SELECT st.*, 
                (SELECT COUNT(*) FROM support_messages WHERE ticket_id = st.id) as message_count,
                (SELECT created_at FROM support_messages WHERE ticket_id = st.id ORDER BY id DESC LIMIT 1) as last_message_at
            FROM support_tickets st
            WHERE st.user_id = :uid
            ORDER BY st.updated_at DESC
        """),
        {"uid": current_user["id"]}
    ).fetchall()
    return rows_to_dict_list(rows)

@router.get("/tickets/{ticket_id}")
def get_ticket_details(
    ticket_id: int,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Fetches details and full conversation history of a user's ticket."""
    ticket_row = conn.execute(
        text("SELECT * FROM support_tickets WHERE id = :id AND user_id = :uid"),
        {"id": ticket_id, "uid": current_user["id"]}
    ).first()

    if not ticket_row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Support ticket not found.")

    msg_rows = conn.execute(
        text("""
            SELECT sm.*, u.full_name as sender_name 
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

@router.post("/tickets/{ticket_id}/messages")
def reply_to_ticket(
    ticket_id: int,
    payload: TicketMessageCreate,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Sends a follow-up reply on an existing ticket."""
    ticket_row = conn.execute(
        text("SELECT * FROM support_tickets WHERE id = :id AND user_id = :uid"),
        {"id": ticket_id, "uid": current_user["id"]}
    ).first()

    if not ticket_row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found.")

    if ticket_row.status == "Closed":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot reply to a closed ticket.")

    conn.execute(
        text("""
            INSERT INTO support_messages (ticket_id, sender_id, sender_role, message)
            VALUES (:tid, :uid, 'user', :msg)
        """),
        {"tid": ticket_id, "uid": current_user["id"], "msg": payload.message.strip()}
    )

    conn.execute(
        text("UPDATE support_tickets SET updated_at = CURRENT_TIMESTAMP WHERE id = :id"),
        {"id": ticket_id}
    )

    return {"success": True, "message": "Reply sent successfully."}

@router.post("/contact")
def submit_contact_form(
    payload: ContactFormCreate,
    conn: Connection = Depends(get_db)
):
    """Handles general inquiries from customers."""
    # Log contact form submission in activity logs
    conn.execute(
        text("""
            INSERT INTO activity_logs (user_id, action, details)
            VALUES (NULL, 'contact_form_submission', :details)
        """),
        {"details": f"Inquiry from {payload.name} ({payload.email}): [{payload.category}] {payload.subject}"}
    )
    return {
        "success": True,
        "message": "Thank you for reaching out! Our support team will get back to you within 24 hours."
    }
