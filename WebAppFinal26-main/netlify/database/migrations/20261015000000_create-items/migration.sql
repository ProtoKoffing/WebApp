-- This creates the "items" table in the database.
-- Each item gets an id number (made automatically) and a title.

CREATE TABLE items (
  id    SERIAL PRIMARY KEY,
  title TEXT NOT NULL
);

CREATE TABLE completions (
  id         SERIAL PRIMARY KEY,
  percentage INTEGER NOT NULL
);