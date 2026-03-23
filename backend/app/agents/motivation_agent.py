from app.agents.llm_client import LLMClient


class MotivationAgent:
    def __init__(self, llm: LLMClient):
        self.llm = llm

    def run(self, name: str | None = None, context: str | None = None) -> str:
        prompt = "You are a positive learning coach. "
        if name:
            prompt += f"Address the learner by name ({name}) when appropriate. "
        prompt += (
            "Provide short, actionable encouragement, highlight progress, and share 3 specific study tips. "
            "Keep it under 200 words.\n\n"
        )
        if context:
            prompt += f"Context about learner performance: {context}\n\n"
        return self.llm.generate(prompt)
