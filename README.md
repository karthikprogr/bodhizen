# BODHIZEN AI

Multi-Agent LLM + RAG-based adaptive learning and coding platform.

## Folder structure

- `backend/` – FastAPI application (auth, chat, quiz, progress, profile, code, RAG)
- `frontend/` – React + Vite + Tailwind dashboard UI
- `data/` – RAG artifacts (FAISS index and document store)

## Backend (FastAPI + Supabase)

### Prerequisites

- Python 3.10+
- A free [Supabase](https://supabase.com) project (see **Database setup** below)
- Internet access for HuggingFace models (`gpt2` + `sentence-transformers/all-MiniLM-L6-v2`)

### Database setup (Supabase – one time)

1. Go to [https://supabase.com](https://supabase.com) and sign up for free.
2. Click **New project**, choose a name, set a DB password, and select the region closest to you.
3. Wait for the project to be provisioned (≈ 1 minute).
4. In the Supabase dashboard go to **SQL Editor** and paste the contents of
   `backend/supabase_schema.sql`, then click **Run**. This creates the `users`
   and `quiz_results` tables with the correct columns, indexes, and RLS policies.
5. Go to **Settings → API** and copy:
   - **Project URL** → `SUPABASE_URL`
   - **service_role** secret key (scroll down in the API page) → `SUPABASE_KEY`
   
   > ⚠️ The `service_role` key bypasses Row-Level Security. Keep it server-side only and never expose it to the browser.

### Backend setup

```bash
cd backend
python -m venv .venv
# Windows:
. .venv/Scripts/activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
```

Copy the example env file and fill in your values:

```bash
cp .env.example .env
# Edit .env and set SUPABASE_URL, SUPABASE_KEY, and JWT_SECRET_KEY
```

Create the data directory for RAG artifacts:

```bash
mkdir -p data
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
- `POST /api/rag/upload` – upload PDFs, chunk + embed + store in FAISS *(requires JWT)*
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

- **Login / Signup** – JWT auth; tokens stored in `localStorage`. Unauthenticated
  visits to any protected route are automatically redirected to `/login`.
- **Dashboard** – progress KPIs, weak topics, adaptive recommendations
- **Chat** – ChatGPT-style UI with agent selector and PDF upload for RAG
- **Quiz** – generate quizzes and log scores/weak topics (feeds dashboard)
- **Code Lab** – send coding problems to Code Agent and show solution + complexity
- **Profile** – account info and progress overview

## RAG & multi-agent

- PDFs are uploaded via `POST /api/rag/upload` (JWT required), parsed, chunked, embedded with
  SentenceTransformers, and stored in FAISS.
- Chat endpoint retrieves top-k similar chunks and injects them into prompts for relevant agents.
- Tutor, Quiz, Code, Planner, and Motivation agents are implemented as separate classes in
  `backend/app/agents/` using a shared LLM client.

## Notes for production

- Replace `gpt2` with a stronger model (e.g., via Ollama or a hosted LLM) and tighten prompt/response limits.
- Set a strong `JWT_SECRET_KEY` in `.env` and enable HTTPS / secure cookies.
- Move FAISS index and document store to persistent storage and consider sharding for scale.
- Add input validation, rate limiting, and logging/observability.
