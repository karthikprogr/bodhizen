from typing import Optional

from supabase import create_client, Client

from app.core.config import settings

_client: Optional[Client] = None


def get_supabase() -> Client:
    """Return a singleton Supabase client (service-role key, server-side only)."""
    global _client
    if _client is None:
        if not settings.SUPABASE_URL or not settings.SUPABASE_KEY:
            raise RuntimeError(
                "SUPABASE_URL and SUPABASE_KEY must be set in backend/.env"
            )
        _client = create_client(settings.SUPABASE_URL, settings.SUPABASE_KEY)
    return _client
