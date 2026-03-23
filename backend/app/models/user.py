from typing import Optional
from datetime import datetime

from pydantic import BaseModel, EmailStr


class User(BaseModel):
    id: Optional[str] = None
    email: EmailStr
    full_name: Optional[str] = None
    hashed_password: str
    created_at: Optional[datetime] = None


class UserProfile(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    total_quizzes_taken: int = 0
    average_score: float = 0.0
    weak_topics: list[str] = []
