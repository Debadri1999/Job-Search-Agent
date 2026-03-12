## Job Hunter AI

Full-stack job search agent for Analytics, Data, and ML roles. The app lets you upload 3 tailored resumes, searches jobs from the last 24 hours using the JSearch API, scores each job with Claude, and shows a ranked dashboard plus Gmail-ready digests.

**Repo:** [Debadri1999/Job-Search-Agent](https://github.com/Debadri1999/Job-Search-Agent)

### Structure

- `backend/` – Express API deployed to Vercel (search, upload, email, schedule, health).
- `frontend/` – Vite + React + Tailwind UI deployed to GitHub Pages.

### Deployed URLs (after you deploy)

- **Frontend (GitHub Pages):** https://debadri1999.github.io/Job-Search-Agent/
- **Backend:** set in Vercel and add to frontend `VITE_API_BASE_URL` for production.

### Getting started (local)

1. Backend:
   - `cd backend`
   - `cp .env.example .env` and fill in `RAPIDAPI_KEY`, `ANTHROPIC_API_KEY`, `GMAIL_*` (or leave empty for demo mode).
   - `npm install`
   - `npm run dev`

2. Frontend:
   - `cd frontend`
   - `cp .env.example .env` and set `VITE_API_BASE_URL` to your backend URL (e.g. `http://localhost:3000`).
   - `npm install`
   - `npm run dev`

Open the frontend dev server URL in a browser; the dashboard works in demo mode even without API keys.

### Deploy

- **Frontend:** Push to `main`; the GitHub Action builds and deploys to GitHub Pages. Or run `cd frontend && npm run build && npm run deploy` (requires `gh-pages` and repo remote).
- **Backend:** Connect the `backend/` folder to Vercel (or use the repo root and set “Root Directory” to `backend`). Add env vars from `backend/.env.example`. Set `ALLOWED_ORIGINS=https://debadri1999.github.io` so the live frontend can call the API.



