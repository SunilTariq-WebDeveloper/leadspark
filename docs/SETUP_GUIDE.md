# LeadSpark Local Setup & Development Guide

Follow these step-by-step instructions to get LeadSpark running locally on Windows.

---

### Prerequisites
- **Python**: Version 3.10, 3.11, 3.12, 3.13, or 3.14 installed with `pip`.
- **Node.js**: Version 18+ and `npm`.
- **MySQL**: Running locally (e.g. through **XAMPP Control Panel** on port `3306`).

---

### Step 1: Start MySQL in XAMPP
1. Open the **XAMPP Control Panel**.
2. Click **Start** next to **MySQL** (default port `3306`).
3. You do not need to manually create `leadspark_db`; the backend creates the database and initializes the tables automatically on first startup.

---

### Step 2: Backend Setup & Virtual Environment

1. Navigate to the `backend/` directory:
   ```powershell
   cd backend
   ```

2. Create the Python virtual environment:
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

5. Configure your environment variables:
   - Copy `.env.example` to `.env`:
     ```powershell
     copy .env.example .env
     ```
   - Open `backend/.env` and configure your API keys:
     - `GOOGLE_MAPS_API_KEY`: Obtain from Google Cloud Console (enable Places API & Geocoding API).
     - `GEMINI_API_KEY`: Obtain from Google AI Studio (https://aistudio.google.com/).
     - `DEV_MODE=True`: During local development, OTPs will be displayed in the terminal if SMTP credentials are blank.

6. Launch the FastAPI server:
   ```powershell
   uvicorn app.main:app --reload --port 8000
   ```
   The backend API will be available at `http://localhost:8000`. Interactive OpenAPI documentation will be at `http://localhost:8000/docs`.

---

### Step 3: Frontend Setup

1. Open a new terminal and navigate to the `frontend/` directory:
   ```powershell
   cd frontend
   ```

2. Install dependencies:
   ```powershell
   npm install
   ```

3. Configure environment variables:
   - Ensure `frontend/.env` contains:
     ```env
     VITE_API_BASE_URL="http://localhost:8000/api"
     ```

4. Start the Vite development server:
   ```powershell
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

### Default Admin Credentials
When the database is initialized, a default administrator account is seeded:
- **Email**: `admin@leadspark.com`
- **Password**: `Admin@123456`
- **Role**: `admin` (unlocks the `/dashboard/admin` console)
