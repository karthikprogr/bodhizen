from typing import Optional
from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class User(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    email: EmailStr
    full_name: Optional[str] = None
    hashed_password: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True


class UserProfile(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    total_quizzes_taken: int = 0
    average_score: float = 0.0
    weak_topics: list[str] = []
