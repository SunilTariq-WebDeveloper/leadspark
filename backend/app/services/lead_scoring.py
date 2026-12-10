from typing import Optional

def calculate_lead_score(
    has_website: bool,
    rating: Optional[float],
    total_reviews: Optional[int],
    phone: Optional[str] = None,
    email: Optional[str] = None
) -> int:
    """
    Computes a lead quality score (0-100) specifically for
    identifying high-value prospects for website development services.
    
    Criteria:
    - No website listed: +40 points (High need for a website)
    - Has website: 0 points (Lower need, maybe redesign)
    - Strong rating (>= 4.2): +20 points (Quality business with good rep)
    - Moderate rating (3.5 - 4.1): +12 points
    - Active customer base (reviews >= 25): +15 points
    - Moderate customer base (reviews 5 - 24): +10 points
    - Verified Phone available: +15 points (Immediate contactability)
    - Email available: +10 points (Email outreach channel)
    """
    score = 0

    # 1. Website Status (Core Criterion)
    if not has_website:
        score += 40
    else:
        score += 5  # Possible redesign candidate

    # 2. Rating (Business reputation & viability)
    r = rating or 0.0
    if r >= 4.2:
        score += 20
    elif r >= 3.5:
        score += 12
    elif r > 0.0:
        score += 5

    # 3. Reviews (Business activity and traffic)
    rev = total_reviews or 0
    if rev >= 50:
        score += 15
    elif rev >= 15:
        score += 10
    elif rev >= 3:
        score += 5

    # 4. Contactability
    if phone and len(phone.strip()) > 5:
        score += 15

    if email and "@" in email:
        score += 10

    # Clamp between 10 and 99
    return min(max(score, 15), 98)

