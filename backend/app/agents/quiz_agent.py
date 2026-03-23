from app.agents.llm_client import LLMClient


class QuizAgent:
    def __init__(self, llm: LLMClient):
        self.llm = llm

    def run(self, topic: str, difficulty: str = "medium") -> str:
        prompt = (
            "You are a quiz generator for a learning platform. "
            "Generate 5 multiple-choice questions (MCQs) about the given topic. "
            "For each question, provide 4 options labeled A, B, C, D, and clearly indicate the correct answer "
            "and a short explanation. Return the quiz in a structured, human-readable text format.\n\n"
            f"Topic: {topic}\nDifficulty: {difficulty}\n"
        )
        return self.llm.generate(prompt)
