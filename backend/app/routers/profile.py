from fastapi import APIRouter, Depends

from app.auth.auth import get_current_user_id
from app.database.supabase_client import get_supabase
from app.services.user_service import get_user_profile
from app.models.user import UserProfile

router = APIRouter()


@router.get("/me", response_model=UserProfile)
async def get_profile(user_id: str = Depends(get_current_user_id), db=Depends(get_supabase)):
    profile = await get_user_profile(db, user_id)
    return profile
