from typing import List

from fastapi import APIRouter, Depends, UploadFile, File
from pydantic import BaseModel

from app.auth.auth import get_current_user_id
from app.rag.pipeline import RAGPipeline
from app.rag.embedder import Embedder
from app.rag.store import DocumentStore
from app.rag.utils import pdf_to_text, chunk_text

router = APIRouter()


class RAGIngestResponse(BaseModel):
    chunks_added: int


embedder = Embedder()
store = DocumentStore()
rag_pipeline = RAGPipeline(store, embedder)


@router.post("/upload", response_model=RAGIngestResponse)
async def upload_pdf(
    file: UploadFile = File(...),
    user_id: str = Depends(get_current_user_id),  # TODO: store chunks per-user for namespaced retrieval
):
    content = await file.read()
    text = pdf_to_text(content)
    chunks = chunk_text(text)
    rag_pipeline.ingest(chunks)
    return RAGIngestResponse(chunks_added=len(chunks))
