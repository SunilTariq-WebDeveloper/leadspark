import json
import logging
from typing import List, Optional, Dict, Any
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db, row_to_dict, rows_to_dict_list
from app.api.deps import get_current_user
from app.schemas.lead import (
    LeadSearchParams,
    LeadSearchResponse,
    SaveLeadRequest,
    UpdateLeadRequest,
    BulkSaveRequest,
    LeadItem,
)
from app.services.google_places import search_google_places, verify_website_url
from app.services.apify_places import search_apify_places

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/search", response_model=LeadSearchResponse)
async def execute_lead_search(
    params: LeadSearchParams,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
):
    """
    Executes live business discovery via Apify Google Maps Scraper or Google Places API,
    records search activity, and checks user saved state.
    """
    provider = (getattr(params, "provider", None) or "apify").lower()

    if provider == "apify":
        search_result = await search_apify_places(
            keyword=params.keyword.strip(),
            country=params.country.strip(),
            city=params.city.strip(),
            max_results=params.max_results or 20,
            min_rating=params.min_rating or 0.0,
            category_filter=params.category,
            website_status_filter=params.website_status or "all",
            phone_filter=params.phone_availability or "all",
            verify_urls=params.verify_urls or False,
        )
    else:
        search_result = await search_google_places(
            keyword=params.keyword.strip(),
            country=params.country.strip(),
            city=params.city.strip(),
            max_results=params.max_results or 20,
            min_rating=params.min_rating or 0.0,
            category_filter=params.category,
            website_status_filter=params.website_status or "all",
            phone_filter=params.phone_availability or "all",
            page_token=params.page_token,
            verify_urls=params.verify_urls or False,
        )

    leads_found = search_result.get("leads", [])

    # Record search history in searches table
    search_record = conn.execute(
        text("""
            INSERT INTO searches (user_id, keyword, country, city, category, results_count)
            VALUES (:uid, :kw, :country, :city, :cat, :cnt)
        """),
        {
            "uid": current_user["id"],
            "kw": params.keyword.strip(),
            "country": params.country.strip(),
            "city": params.city.strip(),
            "cat": params.category,
            "cnt": len(leads_found),
        },
    )
    search_id = search_record.lastrowid

    # Record search results cache
    for lead in leads_found:
        conn.execute(
            text("""
                INSERT INTO search_results (
                    search_id, user_id, place_id, name, category, address,
                    city, country, phone, website, website_status, rating,
                    review_count, latitude, longitude, google_maps_url, lead_score, raw_data
                ) VALUES (
                    :sid, :uid, :pid, :name, :cat, :addr,
                    :city, :country, :phone, :web, :wstatus, :rating,
                    :revs, :lat, :lng, :maps_url, :score, :raw
                )
            """),
            {
                "sid": search_id,
                "uid": current_user["id"],
                "pid": lead["place_id"],
                "name": lead["name"],
                "cat": lead.get("category"),
                "addr": lead.get("address"),
                "city": lead["city"],
                "country": lead["country"],
                "phone": lead.get("phone"),
                "web": lead.get("website"),
                "wstatus": lead.get("website_status", "no_website_listed"),
                "rating": lead.get("rating", 0.0),
                "revs": lead.get("review_count", 0),
                "lat": lead.get("latitude"),
                "lng": lead.get("longitude"),
                "maps_url": lead.get("google_maps_url"),
                "score": lead.get("lead_score", 50),
                "raw": json.dumps(lead),
            },
        )

    # Check which leads are already saved in user's pipeline
    saved_rows = conn.execute(
        text("SELECT place_id FROM leads WHERE user_id = :uid"),
        {"uid": current_user["id"]},
    ).fetchall()
    saved_place_ids = {r.place_id for r in saved_rows}

    enriched_leads = []
    for lead in leads_found:
        lead["is_saved"] = lead["place_id"] in saved_place_ids
        enriched_leads.append(lead)

    search_result["leads"] = enriched_leads
    return search_result


@router.get("/saved", response_model=List[LeadItem])
def get_user_saved_leads(
    status_filter: Optional[str] = Query(None, alias="status"),
    website_status_filter: Optional[str] = Query(None, alias="website_status"),
    search_query: Optional[str] = Query(None, alias="q"),
    is_favorite: Optional[bool] = Query(None),
    sort_by: str = "id",
    sort_order: str = "desc",
    page: int = 1,
    limit: int = 50,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
):
    """Retrieves all saved leads for the logged-in user using pure SQL."""
    conditions = ["l.user_id = :user_id"]
    params: Dict[str, Any] = {"user_id": current_user["id"]}

    if status_filter and status_filter.lower() != "all":
        conditions.append("l.status = :status")
        params["status"] = status_filter

    if website_status_filter and website_status_filter.lower() != "all":
        if website_status_filter == "no_website":
            conditions.append("l.website_status = 'no_website_listed'")
        elif website_status_filter == "has_website":
            conditions.append("l.website_status != 'no_website_listed'")
        else:
            conditions.append("l.website_status = :wb_status")
            params["wb_status"] = website_status_filter

    if is_favorite is not None:
        conditions.append("l.is_favorite = :fav")
        params["fav"] = is_favorite

    if search_query and search_query.strip():
        conditions.append("""
            (l.name LIKE :q OR l.city LIKE :q OR l.category LIKE :q OR l.notes LIKE :q)
        """)
        params["q"] = f"%{search_query.strip()}%"

    allowed_sort_fields = {
        "id": "l.id",
        "name": "l.name",
        "rating": "l.rating",
        "lead_score": "l.lead_score",
        "created_at": "l.created_at",
    }
    sort_column = allowed_sort_fields.get(sort_by, "l.id")
    order_direction = "ASC" if sort_order.lower() == "asc" else "DESC"

    offset = max(0, (page - 1) * limit)
    params["offset"] = offset
    params["limit"] = limit

    where_clause = " AND ".join(conditions)
    sql = f"""
        SELECT l.*, 
            GROUP_CONCAT(DISTINCT lt.tag_name) as tags_str
        FROM leads l
        LEFT JOIN lead_tag_assignments lta ON l.id = lta.lead_id
        LEFT JOIN lead_tags lt ON lta.tag_id = lt.id
        WHERE {where_clause}
        GROUP BY l.id
        ORDER BY {sort_column} {order_direction}
        LIMIT :limit OFFSET :offset
    """

    rows = conn.execute(text(sql), params).fetchall()
    results = []
    for r in rows:
        d = dict(r._mapping)
        tags_str = d.pop("tags_str", None)
        d["tags"] = [t.strip() for t in tags_str.split(",")] if tags_str else []
        d["is_saved"] = True
        results.append(d)

    return results


@router.post("/save", response_model=LeadItem)
def save_lead(
    payload: SaveLeadRequest,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
):
    """Saves or updates a lead in the user's CRM pipeline."""
    existing = conn.execute(
        text("SELECT id FROM leads WHERE user_id = :uid AND place_id = :pid"),
        {"uid": current_user["id"], "pid": payload.place_id},
    ).first()

    if existing:
        lead_id = existing.id
    else:
        insert_res = conn.execute(
            text("""
                INSERT INTO leads (
                    user_id, place_id, name, category, address, city, country,
                    phone, email, website, website_status, rating, review_count,
                    latitude, longitude, google_maps_url, lead_score, status, notes
                ) VALUES (
                    :uid, :pid, :name, :cat, :addr, :city, :country,
                    :phone, :email, :web, :wstatus, :rating, :revs,
                    :lat, :lng, :maps_url, :score, :status, :notes
                )
            """),
            {
                "uid": current_user["id"],
                "pid": payload.place_id,
                "name": payload.name,
                "cat": payload.category or "Business",
                "addr": payload.address,
                "city": payload.city,
                "country": payload.country,
                "phone": payload.phone,
                "email": payload.email,
                "web": payload.website,
                "wstatus": payload.website_status
                or ("no_website_listed" if not payload.website else "website_found"),
                "rating": payload.rating or 0.0,
                "revs": payload.review_count or 0,
                "lat": payload.latitude,
                "lng": payload.longitude,
                "maps_url": payload.google_maps_url,
                "score": payload.lead_score or 50,
                "status": payload.status or "New",
                "notes": payload.notes,
            },
        )
        lead_id = insert_res.lastrowid

        if payload.tags:
            for tag_name in payload.tags:
                clean_tag = tag_name.strip()
                if not clean_tag:
                    continue
                tag_row = conn.execute(
                    text(
                        "SELECT id FROM lead_tags WHERE user_id = :uid AND tag_name = :tag"
                    ),
                    {"uid": current_user["id"], "tag": clean_tag},
                ).first()
                if tag_row:
                    t_id = tag_row.id
                else:
                    t_res = conn.execute(
                        text(
                            "INSERT INTO lead_tags (user_id, tag_name) VALUES (:uid, :tag)"
                        ),
                        {"uid": current_user["id"], "tag": clean_tag},
                    )
                    t_id = t_res.lastrowid
                conn.execute(
                    text(
                        "INSERT IGNORE INTO lead_tag_assignments (lead_id, tag_id) VALUES (:lid, :tid)"
                    ),
                    {"lid": lead_id, "tid": t_id},
                )

    row = conn.execute(
        text("SELECT * FROM leads WHERE id = :id"), {"id": lead_id}
    ).first()
    res = row_to_dict(row)
    res["tags"] = payload.tags or []
    res["is_saved"] = True
    return res


@router.post("/bulk-save")
def bulk_save_leads(
    payload: BulkSaveRequest,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
):
    """Bulk inserts multiple leads into user's CRM pipeline."""
    saved_count = 0
    for lead in payload.leads:
        existing = conn.execute(
            text("SELECT id FROM leads WHERE user_id = :uid AND place_id = :pid"),
            {"uid": current_user["id"], "pid": lead.place_id},
        ).first()

        if not existing:
            conn.execute(
                text("""
                    INSERT INTO leads (
                        user_id, place_id, name, category, address, city, country,
                        phone, email, website, website_status, rating, review_count,
                        latitude, longitude, google_maps_url, lead_score, status, notes
                    ) VALUES (
                        :uid, :pid, :name, :cat, :addr, :city, :country,
                        :phone, :email, :web, :wstatus, :rating, :revs,
                        :lat, :lng, :maps_url, :score, :status, :notes
                    )
                """),
                {
                    "uid": current_user["id"],
                    "pid": lead.place_id,
                    "name": lead.name,
                    "cat": lead.category or "Business",
                    "addr": lead.address,
                    "city": lead.city,
                    "country": lead.country,
                    "phone": lead.phone,
                    "email": lead.email,
                    "web": lead.website,
                    "wstatus": lead.website_status
                    or ("no_website_listed" if not lead.website else "website_found"),
                    "rating": lead.rating or 0.0,
                    "revs": lead.review_count or 0,
                    "lat": lead.latitude,
                    "lng": lead.longitude,
                    "maps_url": lead.google_maps_url,
                    "score": lead.lead_score or 50,
                    "status": lead.status or "New",
                    "notes": lead.notes,
                },
            )
            saved_count += 1

    return {
        "success": True,
        "saved_count": saved_count,
        "message": f"{saved_count} leads added to saved collection.",
    }


@router.get("/{lead_id}", response_model=LeadItem)
def get_lead_details(
    lead_id: int,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
):
    """Fetches details for a single saved lead, including notes and tags."""
    row = conn.execute(
        text("SELECT * FROM leads WHERE id = :id AND user_id = :uid"),
        {"id": lead_id, "uid": current_user["id"]},
    ).first()

    if not row:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Saved lead not found."
        )

    lead = row_to_dict(row)
    tag_rows = conn.execute(
        text("""
            SELECT lt.tag_name FROM lead_tags lt
            JOIN lead_tag_assignments lta ON lt.id = lta.tag_id
            WHERE lta.lead_id = :lid
        """),
        {"lid": lead_id},
    ).fetchall()
    lead["tags"] = [t.tag_name for t in tag_rows]
    lead["is_saved"] = True
    return lead


@router.put("/{lead_id}", response_model=LeadItem)
def update_lead(
    lead_id: int,
    payload: UpdateLeadRequest,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
):
    """Updates lead attributes: status, notes, tags, favorite, follow_up_date."""
    existing = conn.execute(
        text("SELECT * FROM leads WHERE id = :id AND user_id = :uid"),
        {"id": lead_id, "uid": current_user["id"]},
    ).first()

    if not existing:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Saved lead not found."
        )

    updates = []
    params: Dict[str, Any] = {"id": lead_id, "uid": current_user["id"]}

    if payload.name is not None:
        updates.append("name = :name")
        params["name"] = payload.name
    if payload.category is not None:
        updates.append("category = :cat")
        params["cat"] = payload.category
    if payload.phone is not None:
        updates.append("phone = :phone")
        params["phone"] = payload.phone
    if payload.email is not None:
        updates.append("email = :email")
        params["email"] = payload.email
    if payload.website is not None:
        updates.append("website = :web")
        params["web"] = payload.website
    if payload.website_status is not None:
        updates.append("website_status = :wstatus")
        params["wstatus"] = payload.website_status
    if payload.status is not None:
        updates.append("status = :status")
        params["status"] = payload.status
    if payload.is_favorite is not None:
        updates.append("is_favorite = :fav")
        params["fav"] = payload.is_favorite
    if payload.follow_up_date is not None:
        updates.append("follow_up_date = :fdate")
        params["fdate"] = payload.follow_up_date
    if payload.notes is not None:
        updates.append("notes = :notes")
        params["notes"] = payload.notes

    if updates:
        sql = f"UPDATE leads SET {', '.join(updates)}, updated_at = CURRENT_TIMESTAMP WHERE id = :id AND user_id = :uid"
        conn.execute(text(sql), params)

    if payload.tags is not None:
        conn.execute(
            text("DELETE FROM lead_tag_assignments WHERE lead_id = :lid"),
            {"lid": lead_id},
        )
        for tag_name in payload.tags:
            clean = tag_name.strip()
            if not clean:
                continue
            tag_row = conn.execute(
                text("SELECT id FROM lead_tags WHERE user_id = :uid AND tag_name = :t"),
                {"uid": current_user["id"], "t": clean},
            ).first()
            if tag_row:
                tid = tag_row.id
            else:
                tres = conn.execute(
                    text("INSERT INTO lead_tags (user_id, tag_name) VALUES (:uid, :t)"),
                    {"uid": current_user["id"], "t": clean},
                )
                tid = tres.lastrowid
            conn.execute(
                text(
                    "INSERT IGNORE INTO lead_tag_assignments (lead_id, tag_id) VALUES (:lid, :tid)"
                ),
                {"lid": lead_id, "tid": tid},
            )

    updated_row = conn.execute(
        text("SELECT * FROM leads WHERE id = :id"), {"id": lead_id}
    ).first()
    res = row_to_dict(updated_row)

    tag_rows = conn.execute(
        text("""
            SELECT lt.tag_name FROM lead_tags lt
            JOIN lead_tag_assignments lta ON lt.id = lta.tag_id
            WHERE lta.lead_id = :lid
        """),
        {"lid": lead_id},
    ).fetchall()
    res["tags"] = [t.tag_name for t in tag_rows]
    res["is_saved"] = True
    return res


@router.delete("/{lead_id}")
def delete_lead(
    lead_id: int,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
):
    """Deletes a saved lead from user's CRM."""
    existing = conn.execute(
        text("SELECT id FROM leads WHERE id = :id AND user_id = :uid"),
        {"id": lead_id, "uid": current_user["id"]},
    ).first()

    if not existing:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Saved lead not found."
        )

    conn.execute(
        text("DELETE FROM leads WHERE id = :id AND user_id = :uid"),
        {"id": lead_id, "uid": current_user["id"]},
    )
    return {"success": True, "message": "Lead removed from your saved collection."}


@router.post("/{lead_id}/verify-website")
async def verify_lead_website(
    lead_id: int,
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
):
    """Actively tests HTTP/HTTPS reachability of a saved lead's website URL."""
    lead_row = conn.execute(
        text("SELECT id, website FROM leads WHERE id = :id AND user_id = :uid"),
        {"id": lead_id, "uid": current_user["id"]},
    ).first()

    if not lead_row:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Lead not found."
        )

    if not lead_row.website:
        return {
            "success": True,
            "website_status": "no_website_listed",
            "is_verified_http": False,
            "message": "No website URL listed for this business.",
        }

    status_label, is_ok = await verify_website_url(lead_row.website)
    now = datetime.now(timezone.utc)

    conn.execute(
        text("""
            UPDATE leads 
            SET website_status = :wstatus, is_verified_http = :vhttp, verification_timestamp = :ts, updated_at = CURRENT_TIMESTAMP
            WHERE id = :id
        """),
        {"wstatus": status_label, "vhttp": is_ok, "ts": now, "id": lead_id},
    )

    return {
        "success": True,
        "website_status": status_label,
        "is_verified_http": is_ok,
        "verification_timestamp": now.isoformat(),
        "message": f"Website verified as {status_label}.",
    }
