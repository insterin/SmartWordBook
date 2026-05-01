# SmartWordBook

AI-assisted English wordbook. Features:
- Frontend OCR with Tesseract.js
- Reading page with clickable words
- MiMo API proxy for definitions and examples
- Postgres storage (Vercel Postgres compatible)

Setup:

1. Copy `.env.example` to `.env.local` and fill `DATABASE_URL` and `MIMO_TOKEN` if you have them.

Note: `MIMO_TOKEN` is optional for local testing — when not provided the app returns mocked definitions and example sentences so you can fully test the UI without the real MiMo API.
2. Run `npm install` and `npm run dev`.
