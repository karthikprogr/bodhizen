from typing import List

from transformers import pipeline

from app.core.config import settings


class LLMClient:
    def __init__(self):
        self.generator = pipeline("text-generation", model=settings.HF_LLM_MODEL)

    def generate(self, prompt: str, max_new_tokens: int = 256) -> str:
        outputs = self.generator(prompt, max_new_tokens=max_new_tokens, do_sample=True)
        return outputs[0]["generated_text"]

    def chat(self, messages: List[dict], max_new_tokens: int = 256) -> str:
        # Simple prompt concatenation; can be replaced with chat model
        prompt = "\n".join([f"{m['role'].upper()}: {m['content']}" for m in messages])
        return self.generate(prompt + "\nASSISTANT:", max_new_tokens=max_new_tokens)
