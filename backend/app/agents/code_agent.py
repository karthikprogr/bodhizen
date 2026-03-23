from app.agents.llm_client import LLMClient


class CodeAgent:
    def __init__(self, llm: LLMClient):
        self.llm = llm

    def run(self, problem: str, language: str = "python") -> str:
        prompt = (
            "You are a senior software engineer. Given the following coding problem, "
            "provide: (1) a brief reasoning/approach, (2) the complete optimized code solution in "
            f"{language} with helpful comments, and (3) time and space complexity analysis.\n\n"
            f"Problem: {problem}\n\n"
        )
        return self.llm.generate(prompt)
