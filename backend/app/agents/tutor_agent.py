from app.agents.llm_client import LLMClient


class TutorAgent:
    def __init__(self, llm: LLMClient):
        self.llm = llm

    def run(self, topic: str, context: str | None = None) -> str:
        prompt = (
            "You are a patient tutor. Explain the following topic step-by-step "
            "with clear examples, in a structured way with headings and bullet points.\n\n"
            f"Topic: {topic}\n\n"
        )
        if context:
            prompt += f"Relevant context from user materials:\n{context}\n\n"
        return self.llm.generate(prompt)
