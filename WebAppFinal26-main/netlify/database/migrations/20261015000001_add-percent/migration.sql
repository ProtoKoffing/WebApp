-- This creates the "items" table in the database.
-- Each item gets an id number (made automatically) and a title.

ALTER TABLE completions ADD COLUMN percentage NUMERIC(5, 2);
