# LeadSpark REST API Documentation

Base URL: `http://localhost:8000/api`

All protected endpoints require the HTTP header:
`Authorization: Bearer <access_token>`

---

## 1. Authentication (`/api/auth`)
- `POST /api/auth/register`: Register user and send verification OTP.
- `POST /api/auth/verify-otp`: Verify registration OTP and issue JWT token.
- `POST /api/auth/resend-otp`: Resend OTP code with rate-limit cooldown.
- `POST /api/auth/login`: Authenticate email and password, return JWT token.
- `POST /api/auth/forgot-password`: Request a 6-digit password recovery OTP.
- `POST /api/auth/verify-reset-otp`: Validate recovery OTP prior to setting new password.
- `POST /api/auth/reset-password`: Set new password with valid recovery OTP.
- `POST /api/auth/logout`: End session.

---

## 2. User Profile (`/api/users`)
- `GET /api/users/me`: Fetch authenticated user profile.
- `PUT /api/users/me`: Update display name or profile image.
- `PUT /api/users/change-password`: Update password (requires current password).
- `DELETE /api/users/me`: Erase user account and associated pipeline data.

---

## 3. Leads & Search (`/api/leads`)
- `POST /api/leads/search`: Query Google Places Platform for businesses.
- `GET /api/leads/saved`: Retrieve user's saved CRM prospects.
- `POST /api/leads/save`: Save an individual business record.
- `POST /api/leads/bulk-save`: Save multiple business records.
- `PUT /api/leads/{id}/status`: Update lead CRM status, notes, and tags.
- `DELETE /api/leads/{id}`: Delete lead from saved CRM pipeline.
- `POST /api/leads/{id}/verify-website`: Run real-time HTTP reachability check on listed website URL.

---

## 4. Dashboard & Analytics (`/api/dashboard`)
- `GET /api/dashboard/analytics`: Returns real computed SQL metrics:
  - `total_leads_found`
  - `leads_without_websites`
  - `leads_with_websites`
  - `verified_websites`
  - `unverified_websites`
  - `total_searches`
  - `total_saved_leads`
  - `exported_leads`
  - `monthly_activity` (6-month discovery progression)
  - `recent_searches`
  - `recent_leads`

---

## 5. AI Assistant & Gemini (`/api/ai`)
- `GET /api/ai/conversations`: List user's consultation conversations.
- `POST /api/ai/conversations`: Create a new conversation thread.
- `DELETE /api/ai/conversations/{id}`: Delete conversation thread.
- `GET /api/ai/conversations/{id}/messages`: Fetch chat history for thread.
- `POST /api/ai/conversations/{id}/messages`: Submit user prompt, receive grounded Gemini response.
- `POST /api/ai/analyze-lead`: Generate strategic lead analysis.
- `POST /api/ai/generate-outreach`: Generate cold outreach pitch across channels (Email, WhatsApp, Instagram DM, Facebook).

---

## 6. Support Tickets (`/api/support`)
- `GET /api/support/tickets`: List user's submitted support requests.
- `POST /api/support/tickets`: Submit a new support ticket.
- `GET /api/support/tickets/{id}`: View ticket thread and administrator replies.
- `POST /api/support/tickets/{id}/reply`: Send follow-up message on a ticket.
- `POST /api/support/contact`: Submit a general contact form inquiry.

---

## 7. Search History (`/api/history`)
- `GET /api/history`: Retrieve past Google Places queries.
- `DELETE /api/history/{id}`: Remove specific history record.
- `DELETE /api/history`: Clear all search query history.

---

## 8. Export (`/api/export`)
- `POST /api/export/csv`: Stream RFC 4180 CSV file with UTF-8 Byte Order Mark (BOM).

---

## 9. Admin Console (`/api/admin`)
*Requires `role == 'admin'`*
- `GET /api/admin/stats`: Platform-wide registered users, searches, and tickets.
- `GET /api/admin/users`: User management table.
- `PUT /api/admin/users/{id}/status`: Toggle user account suspension/activation.
- `GET /api/admin/tickets`: Support ticket queue across all users.
- `PUT /api/admin/tickets/{id}/status`: Update ticket resolution status.
- `POST /api/admin/tickets/{id}/reply`: Send official admin reply on support thread.
- `GET /api/admin/activity-logs`: System audit logs.
