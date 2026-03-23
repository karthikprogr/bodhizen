from typing import List, Optional
from datetime import datetime

from pydantic import BaseModel, Field


class MCQOption(BaseModel):
    text: str
    is_correct: bool


class MCQQuestion(BaseModel):
    question: str
    options: List[MCQOption]
    explanation: Optional[str] = None


class Quiz(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    user_id: str
    topic: str
    questions: List[MCQQuestion]
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True


class QuizSubmission(BaseModel):
    quiz_id: str
    answers: List[int]


class QuizResult(BaseModel):
    quiz_id: str
    score: float
    total: int
    weak_topics: List[str] = []
