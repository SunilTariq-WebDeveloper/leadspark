# LeadSpark Architecture Documentation

## 1. Overview
LeadSpark is a production-quality, B2B SaaS web application designed to help agencies, freelancers, and sales teams discover established local businesses without official websites and convert them into website development clients.

## 2. High-Level Architecture
- **Frontend**: React (Vite) + Tailwind CSS + Framer Motion + Lucide React + Zustand + React Router.
- **Backend**: FastAPI (Python 3.10+) with REST API endpoints, Pydantic validation, and custom exception handling.
- **Database**: MySQL (via XAMPP or native service on port 3306), database name `leadspark_db`.
- **Query Architecture**: Pure SQL with SQLAlchemy Core (`text()`, `conn.execute()`, `engine.begin()`). **Zero ORM models** (`Base`, `declarative_base()`, `relationship()` are intentionally excluded).
- **External Integrations**:
  - **Google Maps Platform**: Google Places API (Text Search & Details) + Geocoding API.
  - **Google Gemini**: Generative language models via Google AI Studio API for sales pitch generation and prospect strategic analysis.
  - **Email Service**: Python standard `smtplib` supporting SMTP (Gmail, SendGrid, Amazon SES, or custom mail servers) with HTML email templates.

## 3. Database Schema Overview
The system relies on 14 relational tables in `leadspark_db`:
1. `users`: Stores registered accounts, hashed passwords, roles (`user`, `admin`), activation status, and profile info.
2. `otp_verifications`: Tracks 6-digit OTP codes for registration verification and password recovery with attempt limits and expiration.
3. `searches`: Logs user search queries, cities, categories, and results counts.
4. `search_results`: Caches business listings fetched from Google Places mapped to specific user searches.
5. `leads`: User-saved CRM prospects with website verification states, ratings, contact information, and CRM pipeline statuses.
6. `lead_notes`: Follow-up logs and internal client notes attached to specific leads.
7. `lead_tags`: User-customizable categorization tags.
8. `lead_tag_assignments`: Many-to-many relationship linking leads to tags.
9. `conversations`: Chat sessions for the Lead Assistant.
10. `chat_messages`: Individual prompt and response turns with Gemini grounding context.
11. `support_tickets`: Customer support tickets with unique tracking codes (`TK-XXXXX`).
12. `support_messages`: Message threads within support tickets.
13. `outreach_history`: Log of generated cold outreach drafts (Email, WhatsApp, Instagram DM, Facebook).
14. `activity_logs`: Administrative audit log of user logins, exports, and status changes.

## 4. Website Status Logic
Every business prospect is evaluated under a 4-state classification:
- `website_found`: A website URL is listed and HTTP reachability has been verified.
- `no_website_listed`: The Google Places profile contains no website URL (primary target for website development services).
- `website_unverified`: A URL is listed but HTTP reachability check is pending.
- `website_unreachable`: A listed URL was tested via HTTP/HTTPS and returned a client/server error (4xx/5xx) or timed out.

## 5. Security Principles
- Passwords hashed using bcrypt.
- JWT tokens signed with HMAC-SHA256 and expiration.
- Input validation enforced on both frontend (React Hook Form) and backend (Pydantic).
- Parameterized SQL queries prevent SQL injection.
- Role-based authorization (`user` vs `admin`) with user data isolation.
- Dev Mode safeguards: Real OTPs are not exposed in production logs.
