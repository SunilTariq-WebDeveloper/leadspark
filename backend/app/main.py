import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app.core.config import settings
from app.core.database import init_db, engine
from app.api.routes import auth, users, leads, history, ai, export, dashboard, support, admin

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger("leadspark")

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initializes database tables on application startup using direct SQL execution."""
    logger.info("Starting up LeadSpark Backend...")
    try:
        init_db()
    except Exception as e:
        logger.error(f"Startup database initialization error: {e}")
        logger.info(
            "Note: Make sure XAMPP MySQL is running on port 3306. "
            "The app will continue running and retry upon database requests."
        )
    yield
    logger.info("Shutting down LeadSpark Backend...")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Commercial Lead Discovery & Web Sales SaaS Platform",
    version="2.0.0",
    lifespan=lifespan
)

# Configure CORS for Vite React frontend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Content-Disposition"]
)

# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled server error on {request.url.path}: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred. Please verify your configuration and try again."}
    )

# Health Check & System Status
@app.get("/api/health")
def health_check():
    db_ok = False
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
            db_ok = True
    except Exception:
        db_ok = False

    return {
        "status": "healthy" if db_ok else "degraded",
        "product": "LeadSpark",
        "database": f"connected ({settings.DB_NAME})" if db_ok else f"disconnected ({settings.DB_NAME} on port {settings.DB_PORT})",
        "google_places_configured": bool(settings.GOOGLE_MAPS_API_KEY and len(settings.GOOGLE_MAPS_API_KEY) > 10),
        "gemini_ai_configured": bool(settings.GEMINI_API_KEY and len(settings.GEMINI_API_KEY) > 10),
        "smtp_configured": bool(settings.SMTP_USERNAME and settings.SMTP_PASSWORD),
        "dev_mode": settings.DEV_MODE
    }

# Register API Routers
app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["Authentication"])
app.include_router(users.router, prefix=f"{settings.API_V1_STR}/users", tags=["Users"])
app.include_router(leads.router, prefix=f"{settings.API_V1_STR}/leads", tags=["Leads"])
app.include_router(history.router, prefix=f"{settings.API_V1_STR}/history", tags=["Search History"])
app.include_router(ai.router, prefix=f"{settings.API_V1_STR}/ai", tags=["AI Intelligence & Chatbot"])
app.include_router(support.router, prefix=f"{settings.API_V1_STR}/support", tags=["Support & Tickets"])
app.include_router(admin.router, prefix=f"{settings.API_V1_STR}/admin", tags=["Admin Operations"])
app.include_router(export.router, prefix=f"{settings.API_V1_STR}/export", tags=["CSV Export"])
app.include_router(dashboard.router, prefix=f"{settings.API_V1_STR}/dashboard", tags=["Dashboard Analytics"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
