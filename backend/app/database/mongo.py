# This module is kept for backward-compatibility only.
# The application now uses Supabase (PostgreSQL) instead of MongoDB.
# Import from app.database.supabase_client instead.
from app.database.supabase_client import get_supabase  # noqa: F401
