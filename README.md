# Scyen — Full Final (Landing + Chat + Working Stub APIs)

This repo is **ready to run** out-of-the-box (demo mode) and supports real services via env keys.

## Pages
- `/` — Landing page (hero, Try Chat -> /chat, See Pricing scroll, shining buttons)
- `/chat` — Chat UI (sidebar, credits popover on ✨, file attach, guardrails)

## APIs (working stubs)
- `GET /api/me` — demo user
- `GET /api/credits` — demo credits 283
- `GET /api/chats` — demo chat list
- `POST /api/chat` — **if GEMINI_KEY set**: calls Gemini 2.x Flash Lite; else returns demo reply
- `POST /api/files` — echoes uploaded file names (no storage)
- `POST /api/builds/apk` — accepts data, returns ok

## Install
```bash
npm i
npm run dev
```

## Real integrations
- Add env in `.env.local` (e.g., GEMINI_KEY_1). Swap API code to your Supabase & Backblaze as needed.
