-- =============================================================
-- BODHIZEN AI – Supabase (PostgreSQL) Schema
-- Run this SQL in the Supabase SQL Editor before starting the
-- backend for the first time.
-- =============================================================

-- ─── USERS ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.users (
    id            UUID         DEFAULT gen_random_uuid() PRIMARY KEY,
    email         TEXT         UNIQUE NOT NULL,
    full_name     TEXT,
    hashed_password TEXT       NOT NULL,
    created_at    TIMESTAMPTZ  DEFAULT NOW()
);

-- ─── QUIZ RESULTS ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.quiz_results (
    id          UUID         DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id     UUID         NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    score       FLOAT        NOT NULL,
    weak_topics JSONB        DEFAULT '[]'::jsonb,
    created_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quiz_results_user_id ON public.quiz_results (user_id);

-- ─── ROW-LEVEL SECURITY ───────────────────────────────────────
-- Enable RLS so that the anon/authenticated keys (e.g. used by the
-- Supabase JS client from the browser) cannot read or write any data.
-- The backend uses the service-role key which bypasses RLS entirely,
-- so no explicit policy is needed for backend operations.
-- With RLS enabled and no permissive policies defined for anon/user
-- roles, all direct client-side access is denied by default.

ALTER TABLE public.users        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_results ENABLE ROW LEVEL SECURITY;
