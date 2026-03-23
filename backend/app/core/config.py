from functools import lru_cache
from typing import List

from pydantic import AnyHttpUrl
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "BODHIZEN AI"
    MONGO_URI: str = "mongodb://localhost:27017"
    MONGO_DB_NAME: str = "bodhizen_db"

    JWT_SECRET_KEY: str = "CHANGE_ME_SECRET"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24

    HF_LLM_MODEL: str = "gpt2"
    EMBEDDING_MODEL_NAME: str = "sentence-transformers/all-MiniLM-L6-v2"
    FAISS_INDEX_PATH: str = "data/faiss_index.bin"
    DOC_STORE_PATH: str = "data/doc_store.jsonl"

    CORS_ORIGINS: List[AnyHttpUrl] = []

    class Config:
        env_file = ".env"


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
