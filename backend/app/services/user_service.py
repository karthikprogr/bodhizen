from typing import Optional

from passlib.context import CryptContext
from supabase import Client

from app.models.user import User, UserProfile

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


async def get_user_by_email(db: Client, email: str) -> Optional[User]:
    result = db.table("users").select("*").eq("email", email).execute()
    if result.data:
        return User(**result.data[0])
    return None


async def create_user(
    db: Client,
    email: str,
    password: str,
    full_name: Optional[str] = None,
) -> User:
    hashed_password = get_password_hash(password)
    data = {
        "email": email,
        "full_name": full_name,
        "hashed_password": hashed_password,
    }
    result = db.table("users").insert(data).execute()
    return User(**result.data[0])


async def get_user_profile(db: Client, user_id: str) -> UserProfile:
    user_result = (
        db.table("users").select("email, full_name").eq("id", user_id).execute()
    )
    if not user_result.data:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )
    user_doc = user_result.data[0]

    quiz_result = (
        db.table("quiz_results")
        .select("score, weak_topics")
        .eq("user_id", user_id)
        .execute()
    )
    results = quiz_result.data or []

    total_quizzes = len(results)
    avg_score = (
        sum(r.get("score", 0) for r in results) / total_quizzes
        if total_quizzes
        else 0.0
    )
    weak_topics_set: set[str] = set()
    for r in results:
        for t in r.get("weak_topics") or []:
            weak_topics_set.add(t)

    return UserProfile(
        email=user_doc["email"],
        full_name=user_doc.get("full_name"),
        total_quizzes_taken=total_quizzes,
        average_score=avg_score,
        weak_topics=list(weak_topics_set),
    )
