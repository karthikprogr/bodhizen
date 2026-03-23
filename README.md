# BODHIZEN AI

Multi-Agent LLM + RAG-based adaptive learning and coding platform.

## Folder structure

- `backend/` – FastAPI application (auth, chat, quiz, progress, profile, code, RAG)
- `frontend/` – React + Vite + Tailwind dashboard UI
- `data/` – RAG artifacts (FAISS index and document store)
- `models/` – place for any exported model artifacts if you add them

## Backend (FastAPI)

### Requirements

- Python 3.10+
- MongoDB running locally (default URI `mongodb://localhost:27017`)
- Internet access for HuggingFace models (default `gpt2` + `sentence-transformers/all-MiniLM-L6-v2`)

### Setup

```bash
cd backend
python -m venv .venv
. .venv/Scripts/activate  # on Windows
pip install -r requirements.txt
```

Optional: create a `.env` file in `backend/` to override defaults:

```env
MONGO_URI=mongodb://localhost:27017
MONGO_DB_NAME=bodhizen_db
JWT_SECRET_KEY=change_me_to_a_strong_secret
HF_LLM_MODEL=gpt2
EMBEDDING_MODEL_NAME=sentence-transformers/all-MiniLM-L6-v2
FAISS_INDEX_PATH=data/faiss_index.bin
DOC_STORE_PATH=data/doc_store.jsonl
```

### Run backend

```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Key endpoints (all prefixed with `/api`):

- `POST /api/auth/signup` – create account, returns JWT
- `POST /api/auth/login` – login via form data, returns JWT
- `POST /api/chat` – multi-agent chat (general, tutor, quiz, code, planner, motivation) with RAG context
- `POST /api/rag/upload` – upload PDFs, chunk + embed + store in FAISS
- `POST /api/quiz/generate` – generate 5 MCQs as text
- `POST /api/quiz/submit-result` – store quiz score + weak topics
- `POST /api/code/solve` – AI code solution + explanation + complexity
- `GET /api/profile/me` – user profile + progress summary
- `GET /api/progress/summary` – aggregated quiz stats + weak topics

## Frontend (React + Tailwind)

### Setup

```bash
cd frontend
npm install
```

### Run frontend

```bash
cd frontend
npm run dev
```

Vite dev server runs on `http://localhost:5173` and proxies `/api` to the FastAPI backend on port 8000.

## Frontend pages

- Login / Signup – JWT-based auth, tokens stored in `localStorage`
- Dashboard – progress KPIs, weak topics, adaptive recommendations
- Chat – ChatGPT-style UI with agent selector and PDF upload for RAG
- Quiz – generate quizzes and log scores/weak topics (feeds dashboard)
- Code Lab – send coding problems to Code Agent and show solution + complexity
- Profile – account info and progress overview

## RAG & multi-agent

- PDFs are uploaded via `/api/rag/upload`, parsed, chunked, embedded with SentenceTransformers, and stored in FAISS.
- Chat endpoint retrieves top-k similar chunks and injects them into prompts for relevant agents.
- Tutor, Quiz, Code, Planner, and Motivation agents are implemented as separate classes in `backend/app/agents/` using a shared LLM client.

## Notes for production

- Replace `gpt2` with a stronger model (e.g., via Ollama or a hosted LLM) and tighten prompt/response limits.
- Set a strong `JWT_SECRET_KEY` in `.env` and enable HTTPS/secure cookies.
- Move FAISS index and document store to persistent storage and consider sharding for scale.
- Add input validation, rate limiting, and logging/observability.
