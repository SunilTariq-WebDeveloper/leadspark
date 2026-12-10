import logging
import httpx
from typing import List, Dict, Any, Optional, Tuple
from datetime import datetime, timezone
from app.core.config import settings
from app.services.lead_scoring import calculate_lead_score

logger = logging.getLogger(__name__)

async def verify_website_url(url: str) -> Tuple[str, bool]:
    """
    Actively checks the HTTP/HTTPS accessibility of a website URL.
    Returns (status_label, is_verified_boolean).
    Statuses: 'website_found', 'website_unreachable'
    """
    if not url or not url.strip():
        return "no_website_listed", False

    clean_url = url.strip()
    if not clean_url.startswith("http://") and not clean_url.startswith("https://"):
        clean_url = "https://" + clean_url

    try:
        async with httpx.AsyncClient(
            timeout=5.0,
            follow_redirects=True,
            verify=False,
            headers={"User-Agent": "LeadSpark-Bot/1.0 (Business Verification Checker)"}
        ) as client:
            res = await client.head(clean_url)
            if res.status_code < 400:
                return "website_found", True
            
            # Try GET if HEAD was disallowed
            get_res = await client.get(clean_url)
            if get_res.status_code < 400:
                return "website_found", True
            else:
                return "website_unreachable", False
    except Exception as e:
        logger.debug(f"Website verification failed for {clean_url}: {e}")
        return "website_unreachable", False

async def search_google_places(
    keyword: str,
    country: str,
    city: str,
    max_results: int = 20,
    min_rating: float = 0.0,
    category_filter: Optional[str] = None,
    website_status_filter: str = "all",
    phone_filter: str = "all",
    page_token: Optional[str] = None,
    verify_urls: bool = False
) -> Dict[str, Any]:
    """
    Discovers real business listings via official Google Places API.
    Does NOT use mock or dummy business datasets.
    """
    api_key = settings.GOOGLE_MAPS_API_KEY
    if not api_key or len(api_key.strip()) < 10:
        return {
            "success": False,
            "total": 0,
            "keyword": keyword,
            "country": country,
            "city": city,
            "api_configured": False,
            "message": "Google Maps Platform API key is missing. Please configure GOOGLE_MAPS_API_KEY in backend/.env to fetch live business records.",
            "leads": [],
            "next_page_token": None
        }

    query_parts = [keyword.strip()]
    if category_filter and category_filter.lower() != "all":
        query_parts.append(category_filter.strip())
    query_parts.append(f"in {city.strip()}, {country.strip()}")
    query = " ".join(query_parts)

    search_url = "https://maps.googleapis.com/maps/api/place/textsearch/json"
    params = {"query": query, "key": api_key}
    if page_token:
        params["pagetoken"] = page_token

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            res = await client.get(search_url, params=params)
            data = res.json()

            status = data.get("status")
            if status not in ["OK", "ZERO_RESULTS"]:
                err_msg = data.get("error_message", status)
                logger.error(f"Google Places API Text Search error: {status} ({err_msg})")
                return {
                    "success": False,
                    "total": 0,
                    "keyword": keyword,
                    "country": country,
                    "city": city,
                    "api_configured": True,
                    "message": f"Google Places API responded with: {status} ({err_msg})",
                    "leads": [],
                    "next_page_token": None
                }

            places_raw = data.get("results", [])
            next_token = data.get("next_page_token")

            leads: List[Dict[str, Any]] = []

            for place in places_raw[:max_results]:
                place_id = place.get("place_id")
                if not place_id:
                    continue

                # Query place details for accurate website and phone data
                details_url = "https://maps.googleapis.com/maps/api/place/details/json"
                fields = "name,formatted_address,formatted_phone_number,international_phone_number,website,rating,user_ratings_total,geometry,url,business_status,types"
                d_res = await client.get(details_url, params={"place_id": place_id, "fields": fields, "key": api_key})
                d_data = d_res.json()
                details = d_data.get("result", {})

                raw_website = details.get("website")
                has_web = bool(raw_website and len(raw_website.strip()) > 3)

                # Classify website status
                if not has_web:
                    wb_status = "no_website_listed"
                    is_http_ok = False
                    verification_time = datetime.now(timezone.utc)
                else:
                    if verify_urls:
                        wb_status, is_http_ok = await verify_website_url(raw_website)
                        verification_time = datetime.now(timezone.utc)
                    else:
                        wb_status = "website_found"
                        is_http_ok = False
                        verification_time = None

                # Apply website status filter
                if website_status_filter != "all":
                    if website_status_filter == "no_website" and wb_status != "no_website_listed":
                        continue
                    if website_status_filter == "has_website" and wb_status == "no_website_listed":
                        continue
                    if website_status_filter in ["website_found", "website_unverified", "website_unreachable"] and wb_status != website_status_filter:
                        continue

                rating = float(details.get("rating", place.get("rating", 0.0)) or 0.0)
                if rating < min_rating:
                    continue

                phone = details.get("formatted_phone_number") or details.get("international_phone_number")
                if phone_filter == "available" and not phone:
                    continue
                if phone_filter == "not_found" and phone:
                    continue

                total_rev = int(details.get("user_ratings_total", place.get("user_ratings_total", 0)) or 0)
                score = calculate_lead_score(has_web, rating, total_rev, phone, None)

                loc = details.get("geometry", {}).get("location", {})
                types = details.get("types", [])
                primary_cat = types[0].replace("_", " ").title() if types else keyword.title()

                leads.append({
                    "place_id": place_id,
                    "name": details.get("name", place.get("name", "Unknown Business")),
                    "category": primary_cat,
                    "address": details.get("formatted_address", place.get("formatted_address", f"{city}, {country}")),
                    "city": city,
                    "country": country,
                    "phone": phone,
                    "email": None,  # Follows TOS: Google Places does not return email addresses
                    "website": raw_website,
                    "website_status": wb_status,
                    "is_verified_http": is_http_ok,
                    "verification_timestamp": verification_time.isoformat() if verification_time else None,
                    "rating": rating,
                    "review_count": total_rev,
                    "latitude": loc.get("lat"),
                    "longitude": loc.get("lng"),
                    "google_maps_url": details.get("url", f"https://www.google.com/maps/place/?q=place_id:{place_id}"),
                    "lead_score": score,
                    "status": "New"
                })

            return {
                "success": True,
                "total": len(leads),
                "keyword": keyword,
                "country": country,
                "city": city,
                "api_configured": True,
                "leads": leads,
                "next_page_token": next_token
            }
    except Exception as e:
        logger.error(f"Error querying Google Places API: {e}")
        return {
            "success": False,
            "total": 0,
            "keyword": keyword,
            "country": country,
            "city": city,
            "api_configured": True,
            "message": f"Network or connection error during Google Places query: {str(e)}",
            "leads": [],
            "next_page_token": None
        }
