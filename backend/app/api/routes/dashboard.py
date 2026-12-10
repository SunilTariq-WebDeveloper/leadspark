from typing import List, Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.engine import Connection
from app.core.database import get_db, row_to_dict
from app.api.deps import get_current_user
from app.schemas.dashboard import DashboardAnalyticsResponse, DashboardStats, MonthlyActivity

router = APIRouter()

@router.get("/analytics", response_model=DashboardAnalyticsResponse)
def get_dashboard_analytics(
    conn: Connection = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """
    Computes real metrics directly from the MySQL database using aggregation queries.
    Never uses mock or hardcoded statistics.
    """
    uid = current_user["id"]

    # 1. Total Searches by this user
    total_searches = conn.execute(
        text("SELECT COUNT(*) as count FROM searches WHERE user_id = :uid"),
        {"uid": uid}
    ).scalar() or 0

    # 2. Total Leads Found across all searches
    total_found = conn.execute(
        text("SELECT COALESCE(SUM(results_count), 0) FROM searches WHERE user_id = :uid"),
        {"uid": uid}
    ).scalar() or 0

    # 3. Total Saved Leads
    total_saved = conn.execute(
        text("SELECT COUNT(*) FROM leads WHERE user_id = :uid"),
        {"uid": uid}
    ).scalar() or 0

    # 4. Leads Without Websites Listed
    leads_without_websites = conn.execute(
        text("SELECT COUNT(*) FROM leads WHERE user_id = :uid AND website_status = 'no_website_listed'"),
        {"uid": uid}
    ).scalar() or 0

    # 5. Leads With Websites
    leads_with_websites = conn.execute(
        text("SELECT COUNT(*) FROM leads WHERE user_id = :uid AND website_status != 'no_website_listed'"),
        {"uid": uid}
    ).scalar() or 0

    # 6. Verified Websites (HTTP accessibility confirmed)
    verified_websites = conn.execute(
        text("SELECT COUNT(*) FROM leads WHERE user_id = :uid AND is_verified_http = TRUE"),
        {"uid": uid}
    ).scalar() or 0

    # 7. Unverified Websites
    unverified_websites = conn.execute(
        text("SELECT COUNT(*) FROM leads WHERE user_id = :uid AND website_status = 'website_unverified'"),
        {"uid": uid}
    ).scalar() or 0

    # 8. Activity count (e.g. exports or actions)
    exported_count = conn.execute(
        text("SELECT COUNT(*) FROM activity_logs WHERE user_id = :uid AND action = 'export_csv'"),
        {"uid": uid}
    ).scalar() or 0

    stats = DashboardStats(
        total_leads_found=int(total_found),
        leads_without_websites=int(leads_without_websites),
        leads_with_websites=int(leads_with_websites),
        verified_websites=int(verified_websites),
        unverified_websites=int(unverified_websites),
        total_searches=int(total_searches),
        total_saved_leads=int(total_saved),
        exported_leads=int(exported_count)
    )

    # 9. Real Monthly Activity Breakdown (Actual 6-Month SQL aggregation)
    monthly_rows = conn.execute(
        text("""
            SELECT 
                DATE_FORMAT(created_at, '%b') as month_label,
                DATE_FORMAT(created_at, '%Y-%m') as ym,
                COUNT(*) as search_cnt,
                COALESCE(SUM(results_count), 0) as found_cnt
            FROM searches
            WHERE user_id = :uid AND created_at >= DATE_SUB(CURRENT_DATE, INTERVAL 6 MONTH)
            GROUP BY ym, month_label
            ORDER BY ym ASC
        """),
        {"uid": uid}
    ).fetchall()

    no_web_rows = conn.execute(
        text("""
            SELECT 
                DATE_FORMAT(created_at, '%Y-%m') as ym,
                COUNT(*) as noweb_cnt
            FROM leads
            WHERE user_id = :uid AND website_status = 'no_website_listed' AND created_at >= DATE_SUB(CURRENT_DATE, INTERVAL 6 MONTH)
            GROUP BY ym
        """),
        {"uid": uid}
    ).fetchall()

    noweb_map = {r.ym: int(r.noweb_cnt) for r in no_web_rows}

    monthly_activity: List[MonthlyActivity] = []
    for r in monthly_rows:
        monthly_activity.append(
            MonthlyActivity(
                month=r.month_label,
                searches=int(r.search_cnt),
                leads_found=int(r.found_cnt),
                no_website_count=noweb_map.get(r.ym, 0)
            )
        )

    # 10. Real Recent Searches
    recent_searches_rows = conn.execute(
        text("""
            SELECT id, keyword, country, city, category, results_count, created_at 
            FROM searches 
            WHERE user_id = :uid 
            ORDER BY id DESC LIMIT 5
        """),
        {"uid": uid}
    ).fetchall()

    recent_searches = [
        {
            "id": r.id,
            "keyword": r.keyword,
            "country": r.country,
            "city": r.city,
            "category": r.category,
            "results_count": r.results_count,
            "created_at": r.created_at.isoformat() if r.created_at else None
        }
        for r in recent_searches_rows
    ]

    # 11. Real Recent Saved Leads
    recent_leads_rows = conn.execute(
        text("""
            SELECT id, place_id, name, category, city, country, rating, website_status, lead_score, status, created_at
            FROM leads
            WHERE user_id = :uid
            ORDER BY id DESC LIMIT 5
        """),
        {"uid": uid}
    ).fetchall()

    recent_leads = [
        {
            "id": r.id,
            "place_id": r.place_id,
            "name": r.name,
            "category": r.category,
            "city": r.city,
            "country": r.country,
            "rating": r.rating,
            "website_status": r.website_status,
            "has_website": r.website_status != "no_website_listed",
            "lead_score": r.lead_score,
            "status": r.status,
            "created_at": r.created_at.isoformat() if r.created_at else None
        }
        for r in recent_leads_rows
    ]

    return {
        "stats": stats,
        "monthly_activity": monthly_activity,
        "recent_searches": recent_searches,
        "recent_leads": recent_leads
    }
