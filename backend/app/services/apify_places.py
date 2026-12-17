import asyncio
import hashlib
from typing import Dict, Any, List, Optional
from apify_client import ApifyClient
from app.core.config import settings
from app.services.google_places import verify_website_url


def _run_apify_actor(run_input: Dict[str, Any]) -> List[Dict[str, Any]]:
    """Blocking ApifyClient call wrapped for asyncio.to_thread."""
    if not settings.APIFY_TOKEN:
        raise ValueError("APIFY_TOKEN is not configured in environment/settings.")

    client = ApifyClient(settings.APIFY_TOKEN)
    run = client.actor("compass/crawler-google-places").call(run_input=run_input)
    dataset_id = getattr(run, "default_dataset_id", None) or getattr(
        run, "defaultDatasetId", None
    )
    if not dataset_id and isinstance(run, dict):
        dataset_id = run.get("defaultDatasetId")
    if not dataset_id:
        return []
    return client.dataset(dataset_id).list_items().items


async def search_apify_places(
    keyword: str,
    country: str,
    city: str,
    max_results: int = 20,
    min_rating: float = 0.0,
    category_filter: Optional[str] = None,
    website_status_filter: str = "all",
    phone_filter: str = "all",
    verify_urls: bool = False,
) -> Dict[str, Any]:
    """
    Fetches Google Maps places via Apify and normalizes them to match
    LeadSearchResponse and LeadItem schemas.
    """
    location_query = ", ".join([part for part in [city, country] if part])

    run_input: Dict[str, Any] = {
        "searchStringsArray": [keyword],
        "maxCrawledPlacesPerSearch": max_results,
        "language": "en",
    }
    if location_query:
        run_input["locationQuery"] = location_query

    raw_items = await asyncio.to_thread(_run_apify_actor, run_input)

    leads: List[Dict[str, Any]] = []
    for idx, item in enumerate(raw_items):
        rating = float(item.get("totalScore") or 0.0)
        review_count = int(item.get("reviewsCount") or 0)
        phone = item.get("phone")
        website = item.get("website")

        if rating < min_rating:
            continue

        if phone_filter in ("has_phone", "available") and not phone:
            continue
        if phone_filter in ("no_phone", "not_found") and phone:
            continue

        website_status = "website_found" if website else "no_website_listed"
        is_verified_http = False

        if verify_urls and website:
            website_status, is_verified_http = await verify_website_url(website)

        if (
            website_status_filter == "no_website"
            and website_status != "no_website_listed"
        ):
            continue
        if (
            website_status_filter in ("has_website", "website_found")
            and website_status == "no_website_listed"
        ):
            continue

        categories = item.get("categories") or []
        category = category_filter or (categories[0] if categories else "Business")

        location_obj = item.get("location") or {}
        raw_title = str(item.get("title") or "place")
        short_hash = hashlib.md5(
            f"{idx}:{raw_title}:{location_query}".encode("utf-8")
        ).hexdigest()[:12]
        place_id = item.get("placeId") or f"apify_{idx}_{short_hash}"

        lead_score = 50
        if website:
            lead_score += 15
        if phone:
            lead_score += 15
        if rating >= 4.5:
            lead_score += 10
        if review_count >= 50:
            lead_score += 10
        lead_score = min(lead_score, 100)

        leads.append(
            {
                "place_id": place_id,
                "name": item.get("title") or "Unknown Business",
                "category": category,
                "address": item.get("address") or item.get("street") or "",
                "city": item.get("city") or city,
                "country": item.get("countryCode") or country,
                "phone": phone,
                "website": website,
                "website_status": website_status,
                "is_verified_http": is_verified_http,
                "rating": rating,
                "review_count": review_count,
                "latitude": location_obj.get("lat"),
                "longitude": location_obj.get("lng"),
                "google_maps_url": item.get("url"),
                "lead_score": lead_score,
            }
        )

    return {
        "success": True,
        "total": len(leads),
        "keyword": keyword,
        "country": country,
        "city": city,
        "api_configured": bool(settings.APIFY_TOKEN),
        "message": f"Fetched {len(leads)} leads via Apify.",
        "leads": leads,
        "next_page_token": None,
    }
