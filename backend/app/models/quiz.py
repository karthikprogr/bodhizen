from typing import List, Optional
from datetime import datetime

from pydantic import BaseModel


class MCQOption(BaseModel):
    text: str
    is_correct: bool


class MCQQuestion(BaseModel):
    question: str
    options: List[MCQOption]
    explanation: Optional[str] = None


class Quiz(BaseModel):
    id: Optional[str] = None
    user_id: str
    topic: str
    questions: List[MCQQuestion]
    created_at: Optional[datetime] = None


class QuizSubmission(BaseModel):
    quiz_id: str
    answers: List[int]


class QuizResult(BaseModel):
    quiz_id: str
    score: float
    total: int
    weak_topics: List[str] = []
