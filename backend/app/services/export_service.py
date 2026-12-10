import csv
import io
from typing import List, Dict, Any

def generate_leads_csv(leads: List[Dict[str, Any]]) -> str:
    """
    Generates a RFC 4180 compliant CSV string with UTF-8 BOM encoding
    for maximum compatibility with Excel, Google Sheets, and CRM tools.
    """
    output = io.StringIO()
    # Write UTF-8 BOM for Microsoft Excel auto-detection
    output.write("\ufeff")

    headers = [
        "Business Name",
        "Business Category",
        "Email",
        "Phone",
        "Address",
        "City",
        "Country",
        "Website",
        "Website Status",
        "HTTP Verified",
        "Google Rating",
        "Google Reviews",
        "Lead Score",
        "CRM Status",
        "Google Maps URL"
    ]

    writer = csv.writer(output, quoting=csv.QUOTE_MINIMAL)
    writer.writerow(headers)

    for item in leads:
        wstatus = item.get("website_status") or ("website_found" if item.get("website") else "no_website_listed")
        
        row = [
            item.get("name") or "N/A",
            item.get("category") or "N/A",
            item.get("email") or "Not Available",
            item.get("phone") or "Not Available",
            item.get("address") or "N/A",
            item.get("city") or "N/A",
            item.get("country") or "N/A",
            item.get("website") or "None",
            wstatus.replace("_", " ").title(),
            "Yes" if item.get("is_verified_http") else "No",
            item.get("rating") if item.get("rating") is not None else "0.0",
            item.get("review_count") if item.get("review_count") is not None else item.get("total_reviews", 0),
            item.get("lead_score") if item.get("lead_score") is not None else "50",
            item.get("status") or "New",
            item.get("google_maps_url") or "N/A"
        ]
        writer.writerow(row)

    return output.getvalue()
