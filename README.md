# LeadSpark — Lead Discovery & Client Acquisition SaaS Platform

**LeadSpark** is a production-ready, commercial B2B SaaS platform engineered to help web development agencies, freelancers, and sales teams discover established local businesses without official websites and convert them into paying web design clients.

---

## 1. Core Architecture & Technology Stack

### Frontend
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS (Consistent White & Blue SaaS Theme)
- **Routing**: React Router DOM
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Form Handling**: React Hook Form
- **Analytics Visualization**: Recharts
- **HTTP Client**: Axios with centralized request/response interceptors

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **Architecture**: REST API with pure parameterized SQL queries
- **Validation**: Pydantic v2 schemas
- **Database Engine**: SQLAlchemy Core (`text()`, `conn.execute()`, `engine.begin()`)
- **Strict Database Rule**: **Zero ORM models** (`declarative_base()`, `relationship()`, and `session.query()` are prohibited)
- **Database Driver**: PyMySQL
- **Authentication**: JWT access tokens (HMAC-SHA256) & bcrypt password hashing
- **Email Delivery**: Python standard `smtplib` with branded HTML templates

### Database
- **Engine**: MySQL (via local XAMPP MySQL on default port `3306`)
- **Database Name**: `leadspark_db`
- **Schema Management**: Pure SQL DDL scripts (`backend/database/schema.sql`) executed on startup

### External Integrations
- **Google Maps Platform**: Official Google Places API (Text Search & Details) + Geocoding API
- **AI Consultation & Pitch Generation**: Google AI Studio / Gemini API (`gemini-1.5-flash`)
- **Email Service**: SMTP for registration OTP verification, password reset, and confirmation alerts

---

## 2. Directory Structure

```
LeadSpark/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/         # Badge, ProtectedRoute, Skeleton, ToastContainer
│   │   │   ├── dashboard/      # StatsCards, AnalyticsChart, RecentLeads, RecentSearches
│   │   │   ├── layout/         # DashboardLayout, Navbar, Sidebar
│   │   │   └── leads/          # LeadTable, LeadSearchForm, BusinessDetailsModal, OutreachModal
│   │   ├── pages/
│   │   │   ├── admin/          # AdminDashboard (user management, audit logs, ticket queue)
│   │   │   ├── ai/             # AIAssistantPage (persistent consultation with Gemini)
│   │   │   ├── auth/           # Login, Register, VerifyOtp, ForgotPassword (4-step unified form)
│   │   │   ├── dashboard/      # DashboardOverview
│   │   │   ├── landing/        # Commercial LandingPage for unauthenticated visitors
│   │   │   ├── leads/          # FindLeads, MyLeads (CRM pipeline), SearchHistoryPage
│   │   │   ├── settings/       # AccountSettings (profile, password, preferences)
│   │   │   └── support/        # HelpSupport (customer knowledge base, FAQs, ticket tracker)
│   │   ├── services/           # Axios API services for all modules
│   │   ├── store/              # Zustand global stores (auth, leads, UI toasts)
│   │   ├── utils/              # Country and category datasets
│   │   ├── App.jsx             # Main routing configuration
│   │   ├── main.jsx            # React root entry
│   │   └── index.css           # Global Tailwind and font styles
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py         # Auth dependencies & get_db connection provider
│   │   │   └── routes/         # auth, leads, dashboard, ai, support, admin, history, export, users
│   │   ├── core/
│   │   │   ├── config.py       # Pydantic environment settings
│   │   │   ├── database.py     # Pure SQL connection pool & auto-init
│   │   │   ├── email.py        # SMTP email templates & dispatcher
│   │   │   └── security.py     # Password hashing & JWT token handling
│   │   ├── schemas/            # Pydantic validation schemas
│   │   ├── services/           # google_places, ai_service, lead_scoring, export_service
│   │   └── main.py             # FastAPI application entry & router registration
│   │
│   ├── database/
│   │   └── schema.sql          # 14 Relational table definitions in pure SQL
│   │
│   ├── alembic/                # Raw SQL database migrations
│   ├── requirements.txt        # Exact backend dependencies
│   ├── .env.example            # Environment template
│   └── venv/                   # Python virtual environment
│
├── docs/                       # Architecture, setup guide, and API reference
├── .gitignore                  # Git exclusion rules
└── README.md                   # Complete documentation
```

---

## 3. Getting Started

### Step 1: Start MySQL in XAMPP
1. Open the **XAMPP Control Panel**.
2. Click **Start** next to **MySQL** (port `3306`).
3. The database `leadspark_db` will automatically be verified and created on backend launch.

---

### Step 2: Setup Python Virtual Environment & Backend

1. Open PowerShell and navigate to the `backend/` folder:
   ```powershell
   cd backend
   ```

2. Create the virtual environment:
   ```powershell
   python -m venv venv
   ```

3. Activate the virtual environment:
   - On Windows (PowerShell):
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - On Windows (Command Prompt):
     ```cmd
     venv\Scripts\activate.bat
     ```

4. Install the backend dependencies:
   ```powershell
   python -m pip install --upgrade pip
   pip install -r requirements.txt
   ```

5. Configure environment variables:
   Copy `.env.example` to `.env`:
   ```powershell
   copy .env.example .env
   ```
   Open `backend/.env` and update:
   - `GOOGLE_MAPS_API_KEY`: Add your Google Cloud Places Platform key.
   - `GEMINI_API_KEY`: Add your Google AI Studio Gemini API key.
   - `DEV_MODE=True`: During local testing, generated OTPs are printed to terminal and returned in responses when SMTP credentials are left empty.

6. Start the FastAPI backend:
   ```powershell
   uvicorn app.main:app --reload --port 8000
   ```
   - Interactive API Docs: `http://localhost:8000/docs`
   - Base API Endpoint: `http://localhost:8000/api`

---

### Step 3: Setup & Launch Frontend

1. Open a new terminal window and navigate to `frontend/`:
   ```powershell
   cd frontend
   ```

2. Install dependencies:
   ```powershell
   npm install
   ```

3. Start the Vite development server:
   ```powershell
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 4. Key Functional Modules

### Unified 4-Step Password Recovery
The password recovery flow is integrated inside a single, seamless container on `/forgot-password`:
1. **Step 1 (Email)**: User inputs their account email to request a secure 6-digit recovery OTP.
2. **Step 2 (Verify Code)**: User inputs the OTP received via email, supported by an active 45-second resend countdown timer.
3. **Step 3 (New Password)**: User chooses and confirms a new password with client-side match validation.
4. **Step 4 (Confirmation)**: Success screen appears with a button returning the user to `/login`. A confirmation email is also dispatched.

### 4-State Website Availability System
Prospects are labeled under one of four truthful states:
- `website_found`: URL listed on Google Places and verified reachable via HTTP/HTTPS.
- `no_website_listed`: No website listed on Google Places (primary outreach target).
- `website_unverified`: Listed on Google Places, awaiting active HTTP reachability check.
- `website_unreachable`: Listed URL returns an HTTP 4xx/5xx error or connection timeout.

### Customer-Facing Help & Support
- Complete customer knowledge base (Getting Started, Finding Leads, Saving Leads, Managing CRM, Exporting, AI Assistant, Account & Security).
- Categorized FAQ accordion.
- Full Support Ticket Tracker (`TK-XXXXX`) allowing users to submit issues, view admin replies, and respond in-thread.

### Dedicated Admin Console
- Gated at `/dashboard/admin` (accessible only to users with `role == 'admin'`).
- System-wide statistics (registered accounts, platform searches, active tickets).
- User management table with one-click user account suspension and activation.
- Support ticket queue with direct admin reply capabilities.
- Audit activity logs.
- Pre-seeded default admin: `admin@leadspark.com` / `Admin@123456`.

---

## 5. Security & Production Checklist
- Parameterized SQL queries via SQLAlchemy Core protect against SQL injection.
- Role-based permissions guarantee user data isolation (users cannot access another user's leads or tickets).
- Passwords are encrypted using standard bcrypt.
- JWT tokens expire automatically.
- Production-safe OTP logging: Real OTPs are never printed in production environments (`DEV_MODE=False`).
