from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth.auth import get_current_user_id
from app.database.mongo import get_db

router = APIRouter()


class ProgressSummary(BaseModel):
    total_quizzes: int
    average_score: float
    weak_topics: list[str]


@router.get("/summary", response_model=ProgressSummary)
async def get_progress(user_id: str = Depends(get_current_user_id), db=Depends(get_db)):
    cursor = db["quiz_results"].find({"user_id": user_id})
    results = await cursor.to_list(length=None)
    total_quizzes = len(results)
    avg_score = sum(r.get("score", 0) for r in results) / total_quizzes if total_quizzes else 0.0
    weak_topics_set: set[str] = set()
    for r in results:
        for t in r.get("weak_topics", []):
            weak_topics_set.add(t)
    return ProgressSummary(
        total_quizzes=total_quizzes,
        average_score=avg_score,
        weak_topics=list(weak_topics_set),
    )
