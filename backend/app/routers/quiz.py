from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth.auth import get_current_user_id
from app.database.supabase_client import get_supabase
from app.agents.quiz_agent import QuizAgent
from app.agents.llm_client import LLMClient

router = APIRouter()


class QuizRequest(BaseModel):
    topic: str
    difficulty: str = "medium"


class QuizTextResponse(BaseModel):
    quiz_text: str


class QuizSubmitRequest(BaseModel):
    score: float
    weak_topics: list[str] = []


class QuizSubmitResponse(BaseModel):
    ok: bool


llm_client = LLMClient()
quiz_agent = QuizAgent(llm_client)


@router.post("/generate", response_model=QuizTextResponse)
async def generate_quiz(payload: QuizRequest, user_id: str = Depends(get_current_user_id)):
    quiz_text = quiz_agent.run(topic=payload.topic, difficulty=payload.difficulty)
    return QuizTextResponse(quiz_text=quiz_text)


@router.post("/submit-result", response_model=QuizSubmitResponse)
async def submit_quiz_result(
    payload: QuizSubmitRequest,
    user_id: str = Depends(get_current_user_id),
    db=Depends(get_supabase),
):
    db.table("quiz_results").insert(
        {
            "user_id": user_id,
            "score": payload.score,
            "weak_topics": payload.weak_topics,
        }
    ).execute()
    return QuizSubmitResponse(ok=True)
