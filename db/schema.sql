-- Postgres schema for SmartWordBook
CREATE TABLE IF NOT EXISTS words (
  word TEXT PRIMARY KEY,
  phonetic TEXT,
  meaning TEXT,
  examples JSONB,
  appearances INTEGER DEFAULT 0,
  errors INTEGER DEFAULT 0,
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS articles (
  id SERIAL PRIMARY KEY,
  title TEXT,
  content TEXT,
  created_at TIMESTAMP DEFAULT now()
);
