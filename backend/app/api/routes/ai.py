from typing import List, Dict, Any, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db, row_to_dict, rows_to_dict_list
from app.api.deps import get_current_user
from app.services.ai_service import (
    chat_with_gemini,
    analyze_lead_with_gemini,
    generate_outreach_message
)

router = APIRouter()

# Pydantic Schemas for AI & Chatbot
class ConversationCreate(BaseModel):
    title: Optional[str] = "New Lead Strategy Chat"

class ConversationUpdate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)

class ConversationResponse(BaseModel):
    id: int
    user_id: int
    title: str
    created_at: Any
    updated_at: Any

class ChatMessageCreate(BaseModel):
    content: str = Field(..., min_length=1)

class ChatMessageResponse(BaseModel):
    id: int
    conversation_id: int
    role: str
    content: str
    created_at: Any

class LeadAnalysisRequest(BaseModel):
    name: str
    category: str
    city: str
    country: str
    website_status: Optional[str] = "no_website_listed"
    website: Optional[str] = None
    rating: Optional[float] = 0.0
    total_reviews: Optional[int] = 0
    phone: Optional[str] = None

class OutreachRequest(BaseModel):
    channel: str = Field("email", description="email, whatsapp, facebook, instagram")
    lead_name: str
    category: str
    city: str
    country: str
    contact_person: Optional[str] = None
    website_status: Optional[str] = "no_website_listed"

# --- Conversation Endpoints ---

@router.get("/conversations", response_model=List[ConversationResponse])
def get_user_conversations(
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Retrieves all chat conversations for the authenticated user from MySQL."""
    rows = conn.execute(
        text("SELECT * FROM conversations WHERE user_id = :uid ORDER BY updated_at DESC"),
        {"uid": current_user["id"]}
    ).fetchall()
    return rows_to_dict_list(rows)

@router.post("/conversations", response_model=ConversationResponse, status_code=status.HTTP_201_CREATED)
def create_conversation(
    payload: ConversationCreate,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Creates a new AI chat conversation in MySQL."""
    res = conn.execute(
        text("INSERT INTO conversations (user_id, title) VALUES (:uid, :title)"),
        {"uid": current_user["id"], "title": payload.title.strip()}
    )
    conv_id = res.lastrowid
    
    # Seed welcome message
    welcome = (
        "Hello! I am your LeadSpark sales and outreach assistant. "
        "I am connected directly to your saved leads and search queries. "
        "How can I assist you in closing website design clients today?"
    )
    conn.execute(
        text("INSERT INTO chat_messages (conversation_id, user_id, role, content) VALUES (:cid, :uid, 'assistant', :content)"),
        {"cid": conv_id, "uid": current_user["id"], "content": welcome}
    )

    row = conn.execute(
        text("SELECT * FROM conversations WHERE id = :id"),
        {"id": conv_id}
    ).first()
    return row_to_dict(row)

@router.get("/conversations/{conversation_id}")
def get_conversation_with_messages(
    conversation_id: int,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Fetches a conversation and all its historical messages."""
    conv_row = conn.execute(
        text("SELECT * FROM conversations WHERE id = :id AND user_id = :uid"),
        {"id": conversation_id, "uid": current_user["id"]}
    ).first()
    if not conv_row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Conversation not found.")

    msg_rows = conn.execute(
        text("SELECT * FROM chat_messages WHERE conversation_id = :cid ORDER BY id ASC"),
        {"cid": conversation_id}
    ).fetchall()

    return {
        "conversation": row_to_dict(conv_row),
        "messages": rows_to_dict_list(msg_rows)
    }

@router.put("/conversations/{conversation_id}", response_model=ConversationResponse)
def rename_conversation(
    conversation_id: int,
    payload: ConversationUpdate,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Renames an existing conversation."""
    existing = conn.execute(
        text("SELECT id FROM conversations WHERE id = :id AND user_id = :uid"),
        {"id": conversation_id, "uid": current_user["id"]}
    ).first()
    if not existing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Conversation not found.")

    conn.execute(
        text("UPDATE conversations SET title = :title, updated_at = CURRENT_TIMESTAMP WHERE id = :id"),
        {"title": payload.title.strip(), "id": conversation_id}
    )

    row = conn.execute(
        text("SELECT * FROM conversations WHERE id = :id"),
        {"id": conversation_id}
    ).first()
    return row_to_dict(row)

@router.delete("/conversations/{conversation_id}")
def delete_conversation(
    conversation_id: int,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Deletes a conversation and its messages."""
    existing = conn.execute(
        text("SELECT id FROM conversations WHERE id = :id AND user_id = :uid"),
        {"id": conversation_id, "uid": current_user["id"]}
    ).first()
    if not existing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Conversation not found.")

    conn.execute(
        text("DELETE FROM conversations WHERE id = :id"),
        {"id": conversation_id}
    )
    return {"success": True, "message": "Conversation deleted."}

@router.post("/conversations/{conversation_id}/messages")
async def send_chat_message(
    conversation_id: int,
    payload: ChatMessageCreate,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """
    Sends a user prompt to the Gemini assistant, grounded in real MySQL database leads.
    Stores both the user message and assistant reply in MySQL.
    """
    conv_row = conn.execute(
        text("SELECT * FROM conversations WHERE id = :id AND user_id = :uid"),
        {"id": conversation_id, "uid": current_user["id"]}
    ).first()
    if not conv_row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Conversation not found.")

    # 1. Store user message in MySQL
    conn.execute(
        text("INSERT INTO chat_messages (conversation_id, user_id, role, content) VALUES (:cid, :uid, 'user', :content)"),
        {"cid": conversation_id, "uid": current_user["id"], "content": payload.content.strip()}
    )

    # 2. Retrieve recent message history
    history_rows = conn.execute(
        text("SELECT role, content FROM chat_messages WHERE conversation_id = :cid ORDER BY id ASC"),
        {"cid": conversation_id}
    ).fetchall()
    history = [{"role": r.role, "content": r.content} for r in history_rows]

    # 3. Call Gemini with MySQL grounding
    ai_reply = await chat_with_gemini(
        user_message=payload.content.strip(),
        conversation_history=history,
        user_id=current_user["id"],
        conn=conn
    )

    # 4. Store assistant reply in MySQL
    reply_res = conn.execute(
        text("INSERT INTO chat_messages (conversation_id, user_id, role, content) VALUES (:cid, :uid, 'assistant', :content)"),
        {"cid": conversation_id, "uid": current_user["id"], "content": ai_reply}
    )
    reply_id = reply_res.lastrowid

    # 5. Update conversation timestamp
    conn.execute(
        text("UPDATE conversations SET updated_at = CURRENT_TIMESTAMP WHERE id = :id"),
        {"id": conversation_id}
    )

    reply_row = conn.execute(
        text("SELECT * FROM chat_messages WHERE id = :id"),
        {"id": reply_id}
    ).first()

    return {
        "reply": ai_reply,
        "message": row_to_dict(reply_row)
    }

# --- Lead Analysis & Outreach Endpoints ---

@router.post("/analyze-lead")
async def endpoint_analyze_lead(
    payload: LeadAnalysisRequest,
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Produces customized pitch requirements and sales opportunity analysis using Gemini."""
    res = await analyze_lead_with_gemini(
        lead_name=payload.name,
        category=payload.category,
        city=payload.city,
        country=payload.country,
        website_status=payload.website_status or "no_website_listed",
        website=payload.website,
        rating=payload.rating or 0.0,
        review_count=payload.total_reviews or 0,
        phone=payload.phone
    )
    return res

@router.post("/generate-outreach")
async def endpoint_generate_outreach(
    payload: OutreachRequest,
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Produces customized outreach messages for Email, WhatsApp, Facebook, or Instagram."""
    res = await generate_outreach_message(
        channel=payload.channel,
        lead_name=payload.lead_name,
        category=payload.category,
        city=payload.city,
        country=payload.country,
        contact_person=payload.contact_person,
        website_status=payload.website_status or "no_website_listed"
    )
    return res
