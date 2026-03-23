from typing import List, Literal, Optional

from fastapi import APIRouter, Depends

from pydantic import BaseModel

from app.auth.auth import get_current_user_id  # will create helper
from app.agents.llm_client import LLMClient
from app.agents.tutor_agent import TutorAgent
from app.agents.quiz_agent import QuizAgent
from app.agents.code_agent import CodeAgent
from app.agents.planner_agent import PlannerAgent
from app.agents.motivation_agent import MotivationAgent
from app.rag.pipeline import RAGPipeline
from app.rag.embedder import Embedder
from app.rag.store import DocumentStore

router = APIRouter()


class ChatMessage(BaseModel):
    role: Literal["user", "assistant", "system"] = "user"
    content: str


class ChatRequest(BaseModel):
    agent: Literal["general", "tutor", "quiz", "code", "planner", "motivation"] = "general"
    topic: Optional[str] = None
    problem: Optional[str] = None
    goal: Optional[str] = None
    messages: List[ChatMessage]


class ChatResponse(BaseModel):
    reply: str


llm_client = LLMClient()
embedder = Embedder()
store = DocumentStore()
rag_pipeline = RAGPipeline(store, embedder)

tutor_agent = TutorAgent(llm_client)
quiz_agent = QuizAgent(llm_client)
code_agent = CodeAgent(llm_client)
planner_agent = PlannerAgent(llm_client)
motivation_agent = MotivationAgent(llm_client)


@router.post("/", response_model=ChatResponse)
async def chat(payload: ChatRequest, user_id: str = Depends(get_current_user_id)):
    last_user_msg = next((m.content for m in reversed(payload.messages) if m.role == "user"), "")
    context_chunks = [c for c, _ in rag_pipeline.retrieve(last_user_msg, top_k=3)]
    context_text = "\n\n".join(context_chunks) if context_chunks else None

    if payload.agent == "tutor":
        reply = tutor_agent.run(topic=payload.topic or last_user_msg, context=context_text)
    elif payload.agent == "quiz":
        reply = quiz_agent.run(topic=payload.topic or last_user_msg)
    elif payload.agent == "code":
        reply = code_agent.run(problem=payload.problem or last_user_msg)
    elif payload.agent == "planner":
        reply = planner_agent.run(goal=payload.goal or last_user_msg)
    elif payload.agent == "motivation":
        reply = motivation_agent.run(context=context_text)
    else:
        messages = payload.messages.copy()
        if context_text:
            messages.insert(0, ChatMessage(role="system", content="Use this context if relevant:\n" + context_text))
        reply = llm_client.chat([m.dict() for m in messages])

    return ChatResponse(reply=reply)
