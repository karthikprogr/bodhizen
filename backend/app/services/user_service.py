from typing import Optional

from passlib.context import CryptContext
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.models.user import User, UserProfile

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


async def get_user_by_email(db: AsyncIOMotorDatabase, email: str) -> Optional[User]:
    doc = await db["users"].find_one({"email": email})
    if doc:
        return User(**doc)
    return None


async def create_user(db: AsyncIOMotorDatabase, email: str, password: str, full_name: Optional[str] = None) -> User:
    hashed_password = get_password_hash(password)
    user = User(email=email, full_name=full_name, hashed_password=hashed_password)
    insert_result = await db["users"].insert_one(user.dict(by_alias=True))
    user.id = str(insert_result.inserted_id)
    return user


async def get_user_profile(db: AsyncIOMotorDatabase, user_id: str) -> UserProfile:
    user_doc = await db["users"].find_one({"_id": user_id})
    quizzes_cursor = db["quiz_results"].find({"user_id": user_id})
    results = await quizzes_cursor.to_list(length=None)

    total_quizzes = len(results)
    avg_score = sum(r.get("score", 0) for r in results) / total_quizzes if total_quizzes else 0.0
    weak_topics_set = set()
    for r in results:
        for t in r.get("weak_topics", []):
            weak_topics_set.add(t)

    return UserProfile(
        email=user_doc["email"],
        full_name=user_doc.get("full_name"),
        total_quizzes_taken=total_quizzes,
        average_score=avg_score,
        weak_topics=list(weak_topics_set),
    )
