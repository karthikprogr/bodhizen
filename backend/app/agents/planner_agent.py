from app.agents.llm_client import LLMClient


class PlannerAgent:
    def __init__(self, llm: LLMClient):
        self.llm = llm

    def run(self, goal: str, duration_weeks: int = 4) -> str:
        prompt = (
            "You are a study planner AI. Create a structured weekly study plan with clear goals, "
            "daily tasks, and checkpoints based on the learner's goal and timeline.\n\n"
            f"Learning goal: {goal}\nDuration (weeks): {duration_weeks}\n"
        )
        return self.llm.generate(prompt)
