# 🎯 CURSOR PROMPT: Job Hunter AI — Full-Stack Job Search Agent

> **Copy this entire document into Cursor as your project prompt. It contains everything needed to build, deploy, and host the complete application on GitHub Pages (frontend) + Vercel/Railway (backend).**

---

## 📋 PROJECT OVERVIEW

Build "Job Hunter AI" — a full-stack web application that:

1. Lets a user upload up to 3 resumes (PDF/DOCX/TXT)
2. Searches for jobs posted in the **last 24 hours only** using the JSearch API (RapidAPI)
3. Uses Claude AI (Anthropic API) to score each job's relevance against the uploaded resumes
4. Displays a ranked, filterable list of the top 50 most relevant jobs in a beautiful dashboard
5. Has a "Get My Jobs" button that triggers an on-demand search
6. Sends the full job list to the user's Gmail with direct apply links
7. Supports scheduled 12-hour automatic email digests
8. Deploys frontend to **GitHub Pages**, backend to **Vercel** (or Railway/Render)

---

## 🧑‍💻 TARGET USER PROFILE

The primary user is a graduate student job seeker with this profile:
- **Education**: MS in Business Analytics & Data Science, Purdue University (graduating Dec 2026)
- **Experience**: 3+ years as Data Analyst and ETL Engineer at Deloitte
- **Target Roles**: Analytics Engineer, Applied Data Scientist, Data Engineer, ML Engineer, BI Engineer, MLOps Engineer
- **Skills**: Python, SQL, Spark, AWS, Azure, PyTorch, XGBoost, dbt, Airflow, Databricks, Docker, Tableau, Power BI
- **Work Auth**: F1 OPT (STEM OPT eligible) — needs employers open to sponsorship
- **Has 3 tailored ATS-optimized resumes** for the 3 target role categories

---

## 🏗️ ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────────────┐
│                     FRONTEND (GitHub Pages)                         │
│                                                                     │
│  React + Vite + TailwindCSS                                        │
│  ├── Landing Page (hero, features, CTA)                            │
│  ├── Dashboard (job list, filters, scores, apply links)            │
│  ├── Resume Upload (drag-drop, up to 3 files)                     │
│  ├── Settings (email config, search preferences)                   │
│  └── Email Preview (see what the digest looks like)                │
│                                                                     │
│  Calls ──► Backend API                                              │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     BACKEND (Vercel Serverless / Railway)            │
│                                                                     │
│  Node.js + Express (or Python FastAPI)                              │
│  ├── POST /api/search       → Trigger job search pipeline          │
│  ├── POST /api/upload       → Accept resume files                  │
│  ├── POST /api/send-email   → Send digest to Gmail                 │
│  ├── GET  /api/jobs         → Return cached job results            │
│  ├── POST /api/schedule     → Configure 12-hr auto-digest          │
│  └── GET  /api/health       → Health check                        │
│                                                                     │
│  Integrations:                                                      │
│  ├── JSearch API (RapidAPI) → Fetch jobs from Google for Jobs      │
│  ├── Anthropic Claude API   → AI relevance scoring                 │
│  ├── Gmail SMTP / Nodemailer → Send email digests                  │
│  └── node-cron              → 12-hour scheduler                    │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🎨 FRONTEND SPECIFICATION

### Tech Stack
- **Framework**: React 18+ with Vite
- **Styling**: TailwindCSS 3.x
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: React Context + useReducer (no Redux needed)
- **HTTP Client**: Axios or fetch
- **Deployment**: GitHub Pages (via `gh-pages` package)

### Design System

**DO NOT use generic AI aesthetics.** The design should feel like a premium SaaS product.

- **Theme**: Dark mode primary with a deep navy/charcoal base (`#0f172a`, `#1e293b`), electric blue accents (`#3b82f6`), and success green (`#22c55e`) for high-match jobs.
- **Typography**: Use `"Sora"` or `"Plus Jakarta Sans"` from Google Fonts for headings, `"Inter"` for body text. Import via Google Fonts CDN.
- **Cards**: Use glassmorphism style cards with `backdrop-blur-xl`, subtle borders (`border border-white/10`), and soft shadows.
- **Animations**: Staggered fade-in on job cards loading, smooth skeleton loaders during search, pulse animation on the "Get My Jobs" button, number counting animation for stats.
- **Responsive**: Mobile-first. Must work on phone, tablet, desktop.

### Pages & Components

#### 1. Landing / Hero Page (`/`)
```
┌─────────────────────────────────────────────────────────────┐
│  🔍 Job Hunter AI                              [Dashboard]  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│        Your AI-Powered Job Search Agent                     │
│                                                             │
│   Stop scrolling job boards. Let AI find the perfect        │
│   roles for you — scored against YOUR resume,               │
│   delivered to your inbox every 12 hours.                   │
│                                                             │
│          [ 🚀 Get Started ]    [ How it Works ]             │
│                                                             │
│   ┌──────────┐  ┌──────────┐  ┌──────────┐                │
│   │ Upload   │  │ AI Scores│  │ Apply    │                 │
│   │ Resumes  │  │ & Ranks  │  │ Directly │                 │
│   └──────────┘  └──────────┘  └──────────┘                │
│                                                             │
│   Searches: LinkedIn • Indeed • Glassdoor • ZipRecruiter    │
│   Powered by: JSearch API + Claude AI                       │
└─────────────────────────────────────────────────────────────┘
```

#### 2. Dashboard (`/dashboard`)
This is the main view. It contains:

**Top Stats Bar:**
- Total jobs found
- Top matches (score >= 8)
- Strong matches (score 6.5-8)
- New since last search
- Animated number counters on load

**Control Bar:**
- 🔍 **"Get My Jobs"** button — large, prominent, electric blue with pulse animation. Clicking triggers full pipeline: fetch → score → display. Shows progress steps ("Searching Indeed...", "Scoring with AI...", "Ranking results...") as a multi-step progress indicator.
- 📧 **"Email Digest"** button — sends current results to configured email
- ⚙️ **Filters**: Date (24h hard filter - always on, shown as badge), Role type (multi-select: Analytics Engineer, Data Scientist, Data Engineer, etc.), Minimum score slider (1-10), Remote only toggle, Sort by (Score desc, Date desc, Company A-Z)

**Job List:**
Each job card shows:
```
┌─────────────────────────────────────────────────────────────┐
│ #1  [Company Logo]                              Score: 9.2  │
│     Data Engineer                               ████████▒▒  │
│     Goldman Sachs • New York, NY                            │
│     Posted: 2 hours ago                                     │
│                                                             │
│     "Strong match: Python, SQL, Spark, AWS align with..."   │
│                                                             │
│     [OPT Friendly]  [Full-time]  [On-site]                 │
│                                                             │
│     [ 📋 View Details ]         [ 🔗 Apply Now → ]          │
└─────────────────────────────────────────────────────────────┘
```

**Job Detail Modal** (opens on "View Details"):
- Full job description (rendered markdown)
- All match reasons from Claude
- Visa/sponsorship assessment
- Skills overlap visualization (horizontal bar showing resume skills vs. required skills)
- Direct apply link (opens in new tab)
- "Save" / "Dismiss" actions

#### 3. Resume Upload (`/settings` or modal)
- Drag-and-drop zone accepting PDF, DOCX, TXT
- Shows 3 upload slots labeled: "Resume 1 (e.g. Analytics Engineer)", "Resume 2 (e.g. Data Scientist)", "Resume 3 (e.g. Data Engineer)"
- Each slot shows file name, size, upload status
- Preview extracted text (first 500 chars) to verify parsing worked
- Resumes are stored in backend (or localStorage for demo mode)

#### 4. Settings Panel (`/settings`)
- **Email Configuration**: Gmail address, toggle auto-digest on/off, select times (8AM/8PM default)
- **Search Preferences**: Add/remove search queries, add/remove locations, set min score threshold
- **API Keys** (for self-hosted): RapidAPI key, Anthropic API key

### Frontend Routing
```
/                  → Landing page
/dashboard         → Main job dashboard
/settings          → Resume upload + preferences
```

Use React Router v6. GitHub Pages needs HashRouter (`/#/dashboard`) since it doesn't support server-side routing.

---

## ⚙️ BACKEND SPECIFICATION

### Tech Stack (Choose ONE)

**Option A: Node.js (Recommended for Vercel)**
- Express.js or Fastify
- Multer for file uploads
- Nodemailer for Gmail SMTP
- pdf-parse for PDF text extraction
- mammoth for DOCX text extraction
- node-cron for scheduling
- Anthropic SDK (`@anthropic-ai/sdk`)

**Option B: Python (Recommended for Railway/Render)**
- FastAPI with Uvicorn
- python-multipart for uploads
- PyPDF2 for PDF extraction
- python-docx for DOCX extraction
- smtplib for Gmail
- APScheduler for cron
- anthropic SDK

### API Endpoints

#### `POST /api/search`
Triggers the full job search pipeline.

**Request:**
```json
{
  "queries": ["Analytics Engineer", "Data Scientist", ...],
  "locations": ["United States"],
  "resumes": ["base64_encoded_resume_text_1", "base64_encoded_resume_text_2", ...],
  "min_score": 6.0,
  "max_results": 50
}
```

**Response (streamed or polled):**
```json
{
  "status": "complete",
  "total_fetched": 234,
  "total_scored": 234,
  "total_matched": 47,
  "jobs": [
    {
      "rank": 1,
      "job_id": "abc123",
      "title": "Data Engineer",
      "company": "Goldman Sachs",
      "company_logo": "https://...",
      "location": "New York, NY",
      "is_remote": false,
      "posted_at": "2026-03-11T08:00:00Z",
      "posted_ago": "2 hours ago",
      "apply_link": "https://...",
      "description": "Full job description...",
      "employment_type": "FULLTIME",
      "relevance_score": 9.2,
      "match_reasoning": "Strong match: Python, SQL, Spark, AWS align with candidate's Deloitte ETL experience...",
      "visa_risk": "low",
      "matched_skills": ["Python", "SQL", "Spark", "AWS"],
      "missing_skills": ["Kafka"],
      "best_resume_match": "data_engineer_resume.pdf"
    }
  ],
  "search_metadata": {
    "queries_executed": 16,
    "sources": "LinkedIn, Indeed, Glassdoor, ZipRecruiter (via Google for Jobs)",
    "date_filter": "last_24_hours",
    "timestamp": "2026-03-11T14:30:00Z"
  }
}
```

#### `POST /api/upload`
Upload resume files.

**Request:** `multipart/form-data` with up to 3 files
**Response:**
```json
{
  "resumes": [
    { "filename": "analytics_engineer.pdf", "chars_extracted": 4523, "preview": "First 500 chars..." },
    { "filename": "data_scientist.pdf", "chars_extracted": 3891, "preview": "..." }
  ]
}
```

#### `POST /api/send-email`
Send current job results as HTML email.

**Request:**
```json
{
  "email": "deb@gmail.com",
  "jobs": [...],  // or "use_latest": true to use cached results
  "subject_prefix": "🔍 Job Digest"
}
```

#### `GET /api/jobs`
Return cached results from the last search.

#### `GET /api/health`
Returns `{ "status": "ok", "version": "1.0.0" }`

### JSearch API Integration

**Endpoint:** `https://jsearch.p.rapidapi.com/search`

**Headers:**
```
x-rapidapi-key: YOUR_KEY
x-rapidapi-host: jsearch.p.rapidapi.com
```

**Parameters for each search query:**
```
query: "{job_title} in {location}"
page: "1"
num_pages: "2"
date_posted: "today"          ← CRITICAL: This is the 24-hour filter
employment_types: "FULLTIME"
country: "us"
```

**The 16 default search queries to execute:**
```
1.  "Analytics Engineer"
2.  "Analytics Engineer entry level"
3.  "Analytics Engineer SQL dbt"
4.  "Applied Data Scientist"
5.  "Data Scientist entry level"
6.  "Data Scientist machine learning"
7.  "Junior Data Scientist"
8.  "Data Engineer"
9.  "Data Engineer entry level"
10. "Data Engineer Python SQL"
11. "ETL Engineer"
12. "Business Intelligence Engineer"
13. "ML Engineer entry level"
14. "Data Analyst Python"
15. "MLOps Engineer"
16. "AI Engineer entry level"
```

**Deduplication:** Use `job_id` field. Many jobs appear in multiple search results.

**Rate limiting:** Add 500ms delay between API calls. Free tier = 500 requests/month.

### Claude AI Scoring Integration

**Endpoint:** `https://api.anthropic.com/v1/messages`

**Process jobs in batches of 10.** For each batch, send this prompt:

```
You are a job matching assistant. Score each job's relevance to the candidate.

CANDIDATE RESUMES:
{all_resume_texts_truncated_to_3000_chars_each}

CANDIDATE PROFILE SUMMARY:
- MS in Business Analytics & Data Science at Purdue University (graduating Dec 2026)
- 3+ years as Data Analyst and ETL Engineer at Deloitte
- Skills: Python, SQL, Spark, AWS, Azure, PyTorch, XGBoost, dbt, Airflow, Databricks
- Targeting: Analytics Engineer, Applied Data Scientist, Data Engineer roles
- On F1 OPT (STEM OPT eligible) - needs employers open to visa sponsorship

JOBS TO SCORE:
{batch_of_10_jobs_with_title_company_and_truncated_descriptions}

For each job, respond ONLY with a valid JSON array. Each element must have:
- "job_index": (1-based index matching the job order above)
- "score": (float 1.0-10.0, where 10 = perfect match)
- "reason": (1-2 sentences explaining the match quality)
- "visa_risk": ("low", "medium", "high" — likelihood they'll accept OPT/sponsor)
- "matched_skills": (array of skills from candidate that match the job)
- "missing_skills": (array of required skills candidate lacks)
- "best_resume": (which resume type fits best: "analytics_engineer", "data_scientist", "data_engineer")

Respond with ONLY the JSON array, no other text or markdown.
```

**Model:** `claude-sonnet-4-20250514`
**Max tokens:** 2000
**Parse response:** Strip markdown fences, JSON.parse

### Email Digest HTML Template

The email must be a **standalone HTML email** (inline styles, no external CSS) with:

1. **Header banner**: Gradient background (blue → purple), title "🔍 Job Hunter AI — Daily Digest", timestamp, total job count
2. **Stats row**: 3 boxes showing Top Matches / Strong Matches / Worth Reviewing counts
3. **Tier 1 section** (score >= 8): Green "🎯 Top Matches" header, job table
4. **Tier 2 section** (score 6.5-8): Amber "💼 Strong Matches" header, job table  
5. **Tier 3 section** (score < 6.5): Gray "📋 Worth Reviewing" header, job table

Each job row shows: Rank, Company logo (if available), Job title, Company name, Location, Posted date, Relevance score (color-coded), Match reasoning (truncated), Visa badge, and a blue **"Apply →"** button linking to `job_apply_link`.

6. **Footer**: "Powered by Job Hunter AI • Next digest in ~12 hours"

**CRITICAL: All styles must be inline.** Gmail strips `<style>` tags. Use `style="..."` on every element.

---

## 📂 PROJECT STRUCTURE

```
job-hunter-ai/
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── og-image.png
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css              (Tailwind imports)
│   │   ├── components/
│   │   │   ├── Layout.jsx         (nav, footer, dark theme wrapper)
│   │   │   ├── Hero.jsx           (landing page hero section)
│   │   │   ├── Features.jsx       (how it works cards)
│   │   │   ├── Dashboard.jsx      (main job list view)
│   │   │   ├── JobCard.jsx        (individual job card)
│   │   │   ├── JobDetailModal.jsx (expanded job view)
│   │   │   ├── StatsBar.jsx       (animated stats counters)
│   │   │   ├── SearchButton.jsx   (the big "Get My Jobs" button)
│   │   │   ├── FilterBar.jsx      (role, score, remote filters)
│   │   │   ├── ResumeUpload.jsx   (drag-drop file upload)
│   │   │   ├── ProgressSteps.jsx  (multi-step search progress)
│   │   │   ├── SkeletonLoader.jsx (loading placeholders)
│   │   │   ├── SkillsOverlap.jsx  (visual skill comparison)
│   │   │   └── EmailPreview.jsx   (preview email digest)
│   │   ├── context/
│   │   │   └── AppContext.jsx     (global state: jobs, resumes, settings)
│   │   ├── hooks/
│   │   │   ├── useJobSearch.js    (search pipeline hook)
│   │   │   └── useLocalStorage.js (persistent settings)
│   │   ├── utils/
│   │   │   ├── api.js             (backend API calls)
│   │   │   └── formatters.js      (date, score formatting)
│   │   └── config/
│   │       └── searchQueries.js   (default queries list)
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── index.js                   (Express app entry)
│   ├── routes/
│   │   ├── search.js              (POST /api/search)
│   │   ├── upload.js              (POST /api/upload)
│   │   ├── email.js               (POST /api/send-email)
│   │   └── jobs.js                (GET /api/jobs)
│   ├── services/
│   │   ├── jsearchService.js      (JSearch API wrapper)
│   │   ├── claudeService.js       (Anthropic scoring)
│   │   ├── resumeParser.js        (PDF/DOCX text extraction)
│   │   ├── emailService.js        (Gmail SMTP + HTML template)
│   │   └── cacheService.js        (job dedup + caching)
│   ├── templates/
│   │   └── emailDigest.js         (HTML email generator)
│   ├── middleware/
│   │   ├── cors.js
│   │   └── rateLimit.js
│   ├── package.json
│   ├── vercel.json                (Vercel deployment config)
│   └── .env.example
│
├── .github/
│   └── workflows/
│       └── deploy.yml             (GitHub Actions: build + deploy)
│
├── README.md
└── .gitignore
```

---

## 🚀 DEPLOYMENT

### Frontend → GitHub Pages

**`vite.config.js`:**
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/job-hunter-ai/',  // Must match GitHub repo name
  build: {
    outDir: 'dist'
  }
})
```

**`package.json` scripts:**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "deploy": "gh-pages -d dist"
  }
}
```

**Deploy command:**
```bash
cd frontend
npm run build
npm run deploy
```

This publishes to `https://<username>.github.io/job-hunter-ai/`

### Backend → Vercel

**`vercel.json`:**
```json
{
  "version": 2,
  "builds": [
    { "src": "index.js", "use": "@vercel/node" }
  ],
  "routes": [
    { "src": "/api/(.*)", "dest": "index.js" }
  ]
}
```

**Environment variables in Vercel dashboard:**
```
RAPIDAPI_KEY=xxx
ANTHROPIC_API_KEY=xxx
GMAIL_ADDRESS=xxx
GMAIL_APP_PASSWORD=xxx
```

### GitHub Actions CI/CD (`.github/workflows/deploy.yml`)

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: cd frontend && npm ci && npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./frontend/dist
```

---

## ⚡ CRITICAL REQUIREMENTS (NON-NEGOTIABLE)

1. **24-HOUR FILTER IS HARD-CODED**: The `date_posted: "today"` parameter must ALWAYS be sent to JSearch API. This is not user-configurable. The UI should show a permanent badge: "Only jobs posted in last 24 hours" with a lock icon. This filter must never be removed.

2. **TOP 50 JOBS MAX**: After deduplication and scoring, only the top 50 jobs (by relevance score) are shown and emailed. This prevents information overload.

3. **EVERY JOB MUST HAVE AN APPLY LINK**: If `job_apply_link` is null or empty, exclude that job from results entirely. The "Apply →" button must open the actual application page in a new tab.

4. **EMAIL MUST WORK**: The Gmail SMTP integration is core functionality, not optional. Use Gmail App Passwords (not OAuth for simplicity). The email must render correctly in Gmail, Outlook, and Apple Mail (all inline styles, table-based layout, max-width 600px).

5. **RESUME MATCHING AGAINST ALL 3 RESUMES**: When scoring, Claude receives all 3 resume texts. The response must indicate which resume is the best match for each job (so the user knows which resume to submit).

6. **PROGRESS FEEDBACK**: When the user clicks "Get My Jobs", they must see real-time progress. Show steps like:
   - Step 1/4: "Searching 16 job queries across LinkedIn, Indeed, Glassdoor..."
   - Step 2/4: "Found 187 jobs. Deduplicating..."
   - Step 3/4: "Scoring 142 unique jobs with AI..."
   - Step 4/4: "Ranking and selecting top 50..."
   Use Server-Sent Events (SSE) or polling to update the UI.

7. **MOBILE-RESPONSIVE**: The dashboard must be fully usable on mobile. Job cards should stack vertically. Filters should collapse into a slide-out drawer on mobile.

8. **ERROR HANDLING**: If JSearch API fails, show a clear error with retry button. If Claude API fails, fall back to keyword-based scoring (don't block the entire pipeline). If email fails, save HTML locally and show download link.

9. **NO AUTHENTICATION REQUIRED**: This is a personal tool. No login system. API keys are stored as environment variables on the backend. The frontend is a static site anyone can view, but the backend enforces rate limiting.

10. **DEMO MODE**: If no API keys are configured, the app should work with mock data (20 sample jobs with realistic data) so the UI can be demonstrated without API costs.

---

## 🧪 TESTING CHECKLIST

Before deployment, verify:

- [ ] "Get My Jobs" button triggers search and shows progress steps
- [ ] Jobs display with correct scores, companies, apply links
- [ ] Clicking "Apply →" opens the correct application page in a new tab
- [ ] Filters work: role type, minimum score, remote toggle
- [ ] Sort works: by score, by date, by company
- [ ] Job detail modal shows full description and skills overlap
- [ ] Resume upload accepts PDF, DOCX, TXT (up to 3 files)
- [ ] Email digest sends with all jobs, links, and proper formatting
- [ ] Email renders correctly in Gmail (check: no broken styles)
- [ ] Mobile responsive: test on 375px viewport
- [ ] Demo mode works with mock data when API keys are missing
- [ ] Error states: API failure shows retry option
- [ ] Loading states: skeleton loaders during search
- [ ] 24-hour filter badge is always visible and locked
- [ ] Deployed frontend loads at GitHub Pages URL
- [ ] Backend health check returns 200

---

## 💰 COST ESTIMATES

| Service | Free Tier | Monthly Cost |
|---------|-----------|-------------|
| JSearch API (RapidAPI) | 500 req/month | $0 (free tier) or $30 (basic) |
| Anthropic Claude API | Pay-per-use | ~$2-5/month (2 runs/day) |
| Gmail SMTP | Unlimited | $0 |
| Vercel (backend) | 100GB bandwidth | $0 (hobby tier) |
| GitHub Pages (frontend) | Unlimited | $0 |
| **TOTAL** | | **$2-35/month** |

---

## 🔧 ENVIRONMENT VARIABLES

### Frontend (`.env`)
```
VITE_API_BASE_URL=https://your-backend.vercel.app
VITE_APP_TITLE=Job Hunter AI
```

### Backend (`.env`)
```
# JSearch API (RapidAPI)
RAPIDAPI_KEY=your_key_here

# Anthropic Claude API  
ANTHROPIC_API_KEY=your_key_here

# Gmail SMTP
GMAIL_ADDRESS=your.email@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
DEFAULT_RECIPIENT=your.email@gmail.com

# CORS
ALLOWED_ORIGINS=https://yourusername.github.io

# App Config
PORT=3000
NODE_ENV=production
```

---

## 📝 IMPLEMENTATION ORDER

Build in this exact sequence:

### Phase 1: Backend Core
1. Set up Express/Fastify project with CORS
2. Implement JSearch API service (fetch + dedup + 24h filter)
3. Implement Claude scoring service (batch processing)
4. Implement resume parser (PDF + DOCX)
5. Wire up `POST /api/search` endpoint
6. Test with Postman/curl

### Phase 2: Frontend Shell
7. Set up Vite + React + Tailwind + React Router (HashRouter)
8. Build Layout component (dark theme, navigation)
9. Build Landing/Hero page
10. Build Dashboard skeleton with mock data

### Phase 3: Frontend Features
11. Build JobCard and JobDetailModal components
12. Build SearchButton with progress steps
13. Build FilterBar with all filters
14. Build StatsBar with animated counters
15. Connect frontend to backend API

### Phase 4: Email & Upload
16. Build ResumeUpload component
17. Build email HTML template generator
18. Implement `POST /api/send-email`
19. Build EmailPreview component
20. Add "Email Digest" button to dashboard

### Phase 5: Polish & Deploy
21. Add demo mode with mock data
22. Add error handling and retry logic
23. Mobile responsive fixes
24. Deploy backend to Vercel
25. Deploy frontend to GitHub Pages
26. Set up GitHub Actions for auto-deploy
27. End-to-end testing

---

## 🎯 FINAL NOTES FOR CURSOR

- **Be opinionated about design.** Don't make it look like a Bootstrap template. Make it look like Linear, Vercel, or Raycast — dark, refined, with purposeful animations.
- **Code quality matters.** Use proper error boundaries, loading states, and TypeScript if comfortable.
- **The "Get My Jobs" button is the star of the show.** Make it unmissable — large, animated, prominent. This is the primary CTA.
- **Job cards should be scannable.** A user should understand score + company + title + location in < 2 seconds per card.
- **The apply link is sacred.** Every job MUST have a working apply link. This is the entire point of the tool.
- **Keep it fast.** Use React.memo on job cards, virtualize the list if needed (react-window), lazy load images.

Build this as if it were a portfolio project that a hiring manager at a top tech company would review. The code should be clean, the UI should be impressive, and the functionality should work end-to-end.
