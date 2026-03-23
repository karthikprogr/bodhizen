from typing import List, Tuple

from app.rag.store import DocumentStore
from app.rag.embedder import Embedder


class RAGPipeline:
    def __init__(self, store: DocumentStore, embedder: Embedder):
        self.store = store
        self.embedder = embedder

    def ingest(self, chunks: List[str]) -> None:
        embeddings = self.embedder.embed_texts(chunks)
        self.store.add_documents(chunks, embeddings)

    def retrieve(self, query: str, top_k: int = 5) -> List[Tuple[str, float]]:
        query_emb = self.embedder.embed_texts([query])[0]
        return self.store.search(query_emb, top_k=top_k)
