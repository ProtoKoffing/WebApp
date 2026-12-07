CREATE TABLE completions (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);