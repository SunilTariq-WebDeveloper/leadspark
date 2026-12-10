import os
import logging
from typing import Generator, Dict, Any, List, Optional
from sqlalchemy import create_engine, text
from sqlalchemy.engine import Connection, Row
import pymysql
from pymysql.cursors import DictCursor
from app.core.config import settings
from app.core.security import get_password_hash

logger = logging.getLogger(__name__)

# SQLAlchemy Core Engine for MySQL with connection pooling
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,
    pool_recycle=3600,
    pool_size=10,
    max_overflow=20,
    echo=False
)

def get_db() -> Generator[Connection, None, None]:
    """
    FastAPI dependency that yields an active database connection within a transaction.
    Commits automatically on normal exit, rolls back on exception.
    """
    with engine.begin() as conn:
        yield conn

def row_to_dict(row: Optional[Row]) -> Optional[Dict[str, Any]]:
    """Converts a SQLAlchemy Core Row to a standard Python dictionary."""
    if row is None:
        return None
    return dict(row._mapping)

def rows_to_dict_list(rows: List[Row]) -> List[Dict[str, Any]]:
    """Converts a list of SQLAlchemy Core Rows to a list of standard dictionaries."""
    return [dict(r._mapping) for r in rows]

def ensure_database_exists() -> bool:
    """
    Connects to MySQL server (without selecting a specific database)
    and creates the database leadspark_db if it does not already exist.
    """
    try:
        conn = pymysql.connect(
            host=settings.DB_HOST,
            port=settings.DB_PORT,
            user=settings.DB_USER,
            password=settings.DB_PASSWORD,
            charset="utf8mb4",
            cursorclass=DictCursor
        )
        with conn.cursor() as cursor:
            cursor.execute(
                f"CREATE DATABASE IF NOT EXISTS `{settings.DB_NAME}` "
                "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
            )
        conn.commit()
        conn.close()
        logger.info(f"Database `{settings.DB_NAME}` verified/created successfully.")
        return True
    except Exception as e:
        logger.error(
            f"Failed to verify/create database '{settings.DB_NAME}': {e}. "
            "Please ensure XAMPP MySQL is started and running on port 3306."
        )
        return False

def init_db():
    """
    Executes table definitions from schema.sql using direct SQL queries.
    Seeds default admin account if not present.
    """
    ensure_database_exists()

    schema_path_app = os.path.join(os.path.dirname(os.path.dirname(__file__)), "database", "schema.sql")
    schema_path_root = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "database", "schema.sql")
    schema_path = schema_path_root if os.path.exists(schema_path_root) else schema_path_app
    if not os.path.exists(schema_path):
        logger.error(f"Schema file not found at {schema_path}")
        return

    try:
        with open(schema_path, "r", encoding="utf-8") as f:
            sql_script = f.read()

        # Split SQL statements safely
        statements = [stmt.strip() for stmt in sql_script.split(";") if stmt.strip()]

        with engine.begin() as conn:
            for stmt in statements:
                # Skip database creation/use in per-connection statements
                if stmt.upper().startswith("CREATE DATABASE") or stmt.upper().startswith("USE"):
                    continue
                conn.execute(text(stmt))

            # Seed default admin user if not exists
            admin_check = conn.execute(
                text("SELECT id FROM users WHERE email = :email"),
                {"email": "admin@leadspark.com"}
            ).first()

            if not admin_check:
                admin_pw_hash = get_password_hash("Admin@LeadSpark2026!")
                conn.execute(
                    text("""
                        INSERT INTO users (full_name, email, password_hash, role, is_verified, is_active)
                        VALUES (:name, :email, :pwd, 'admin', TRUE, TRUE)
                    """),
                    {
                        "name": "LeadSpark Admin",
                        "email": "admin@leadspark.com",
                        "pwd": admin_pw_hash
                    }
                )
                logger.info("Default administrator account seeded: admin@leadspark.com")

        logger.info("All LeadSpark database tables initialized successfully using SQL queries.")
    except Exception as e:
        logger.error(f"Error during SQL database initialization: {e}")
