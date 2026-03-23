from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth.auth import get_current_user_id
from app.agents.code_agent import CodeAgent
from app.agents.llm_client import LLMClient

router = APIRouter()


class CodeRequest(BaseModel):
    problem: str
    language: str = "python"


class CodeResponse(BaseModel):
    answer: str


llm_client = LLMClient()
code_agent = CodeAgent(llm_client)


@router.post("/solve", response_model=CodeResponse)
async def solve_code(payload: CodeRequest, user_id: str = Depends(get_current_user_id)):
    answer = code_agent.run(problem=payload.problem, language=payload.language)
    return CodeResponse(answer=answer)
