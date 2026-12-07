CREATE TABLE completions (
  id SERIAL PRIMARY KEY,
  completion TEXT NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);