import json
from pathlib import Path
from typing import List, Tuple

import faiss
import numpy as np

from app.core.config import settings


class DocumentStore:
    def __init__(self, index_path: str | None = None, doc_store_path: str | None = None):
        self.index_path = index_path or settings.FAISS_INDEX_PATH
        self.doc_store_path = doc_store_path or settings.DOC_STORE_PATH

        self.documents: List[str] = []
        self.index = None
        self.dimension = None

        self._load()

    def _load(self) -> None:
        doc_path = Path(self.doc_store_path)
        if doc_path.exists():
            with doc_path.open("r", encoding="utf-8") as f:
                for line in f:
                    self.documents.append(json.loads(line)["text"])

        index_file = Path(self.index_path)
        if index_file.exists():
            self.index = faiss.read_index(self.index_path)
            self.dimension = self.index.d

    def _save_docs(self) -> None:
        doc_path = Path(self.doc_store_path)
        doc_path.parent.mkdir(parents=True, exist_ok=True)
        with doc_path.open("w", encoding="utf-8") as f:
            for text in self.documents:
                f.write(json.dumps({"text": text}) + "\n")

    def _init_index(self, dim: int):
        self.dimension = dim
        self.index = faiss.IndexFlatL2(dim)

    def add_documents(self, texts: List[str], embeddings: List[np.ndarray]) -> None:
        if not texts:
            return
        if self.index is None:
            self._init_index(embeddings[0].shape[0])

        self.documents.extend(texts)
        vectors = np.vstack(embeddings).astype("float32")
        self.index.add(vectors)

        Path(self.index_path).parent.mkdir(parents=True, exist_ok=True)
        faiss.write_index(self.index, self.index_path)
        self._save_docs()

    def search(self, query_embedding: np.ndarray, top_k: int = 5) -> List[Tuple[str, float]]:
        if self.index is None or len(self.documents) == 0:
            return []
        q = query_embedding.reshape(1, -1).astype("float32")
        distances, indices = self.index.search(q, top_k)
        results: List[Tuple[str, float]] = []
        for idx, dist in zip(indices[0], distances[0]):
            if idx < 0 or idx >= len(self.documents):
                continue
            results.append((self.documents[idx], float(dist)))
        return results
