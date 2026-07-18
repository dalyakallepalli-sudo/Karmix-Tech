# AI Resume & Cover Letter Generator

A full-stack AI-powered platform for building ATS-friendly resumes, personalized cover letters, ATS analysis, and resume optimization.

**Stack:** React + Vite + TypeScript + Tailwind (client) · Node.js + Express + TypeScript + MongoDB (server) · Google Gemini (AI) · pdf-lib / docx (exports)

---

## 1. What's fully wired up vs. scaffolded

This project ships as a **working, end-to-end skeleton**, not a finished commercial product. Be aware of the current state before demoing or deploying:

**Fully implemented and working:**
- JWT auth (register/login/me), password hashing, protected routes
- Forgot/reset password flow (email + token, expiring after 1 hour) — ships with a console-logging email stub for local dev; swap in a real provider (see `server/src/services/emailService.ts`) for production
- User profile CRUD
- Resume CRUD + AI generation (Gemini) + AI optimize + AI ATS analysis
- Cover letter AI generation + CRUD
- PDF export (pdf-lib) and DOCX export (docx) — **each of the 6 templates (classic/modern/minimal/professional/corporate/creative) now has its own distinct visual layout**: header style (centered/left/banner/sidebar), accent color, font pairing, and section-header treatment, defined once in `server/src/config/templateStyles.ts` and shared by both renderers
- Admin Dashboard: live platform stats, user list with search + role management + delete, and a recent-activity feed — all backed by real `/api/admin/*` routes restricted to `role: admin`
- Resume Builder 9-step wizard, History (search/rename/duplicate/delete/download), ATS Checker, Optimizer, Cover Letter Builder
- Landing page, auth pages, dashboard shell, dark mode, responsive layout, loading skeletons
- Test suite (Jest + Supertest): Zod validator unit tests, PDF/DOCX renderer tests across all 6 templates, and auth/resume integration tests covering registration, login, ownership checks, and AI-route validation (see Testing section below for how to run it)

**Scaffolded / stubbed (needs follow-up work before production use):**
- Google OAuth is not implemented (email/password only)
- Markdown/TXT export buttons are not yet added (PDF/DOCX are live)
- Rate limiting, Helmet, CORS, and input validation (Zod) are in place; add request logging/monitoring (e.g. Sentry) before production
- The email service logs to the console in development — connect a real provider (Resend, SendGrid, etc.) before relying on password reset emails in production

---

## 2. Folder Structure

```
ai-resume-builder/
├── client/                      # React + Vite + TS frontend
│   └── src/
│       ├── components/
│       │   ├── ui/              # Button, Input, Card, Skeleton
│       │   └── layout/          # Navbar, Sidebar, Topbar
│       ├── pages/
│       │   ├── auth/            # Login, Register, ForgotPassword
│       │   ├── dashboard/       # Dashboard, Profile, Settings, Templates, Admin
│       │   ├── resume/          # Builder, ATS Checker, Optimizer, History
│       │   └── coverletter/     # Cover Letter Builder
│       ├── layouts/             # DashboardLayout, ProtectedRoute
│       ├── context/             # AuthContext, ThemeContext
│       ├── services/            # api.ts (axios), authService, resumeService, coverLetterService
│       └── types/                # Shared TS interfaces
│
└── server/                      # Express + TS backend
    └── src/
        ├── config/              # env.ts, db.ts, templateStyles.ts (per-template PDF/DOCX styling)
        ├── models/              # User, Profile, Resume, CoverLetter, Template, ActivityLog
        ├── controllers/         # authController, userController, resumeController, coverLetterController, adminController
        ├── routes/               # authRoutes, userRoutes, resumeRoutes, coverLetterRoutes, adminRoutes
        ├── middleware/          # auth, errorHandler, rateLimiter
        ├── services/            # aiService (Gemini), pdfService, docxService, tokenService, emailService
        ├── prompts/             # resumeGenerationPrompt, coverLetterPrompt, atsAnalysisPrompt, resumeOptimizerPrompt
        └── validators/          # Zod schemas
    └── tests/                   # Jest + Supertest: validators, exporters, auth & resume integration tests
```

---

## 3. Setup Instructions

### Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (or local MongoDB)
- A Gemini API key (https://ai.google.dev)

### Backend

```bash
cd server
cp .env.example .env     # then fill in MONGO_URI, JWT_SECRET, GEMINI_API_KEY
npm install
npm run dev               # starts on http://localhost:5000
```

### Frontend

```bash
cd client
cp .env.example .env      # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                # starts on http://localhost:5173
```

---

## 4. npm Commands

| Location | Command | Purpose |
|---|---|---|
| server | `npm run dev` | Run API with hot reload (ts-node + nodemon) |
| server | `npm run build` | Compile TypeScript to `dist/` |
| server | `npm start` | Run compiled server (`dist/index.js`) |
| server | `npm test` | Run Jest tests |
| client | `npm run dev` | Run Vite dev server |
| client | `npm run build` | Type-check + production build to `dist/` |
| client | `npm run preview` | Preview the production build locally |

---

## 5. Sample `.env.example` files

**server/.env.example**
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/ai-resume-builder
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**client/.env.example**
```
VITE_API_URL=http://localhost:5000/api
```

---

## 6. Deployment

**Frontend → Vercel**
1. Push this repo to GitHub.
2. Import the repo in Vercel, set the root directory to `client`.
3. Build command: `npm run build`, Output directory: `dist`.
4. Add env var `VITE_API_URL` pointing to your deployed backend URL.

**Backend → Render**
1. Create a new Web Service, root directory `server`.
2. Build command: `npm install && npm run build`.
3. Start command: `npm start`.
4. Add env vars from `server/.env.example` (use your real MongoDB URI, JWT secret, Gemini key, and set `CLIENT_URL` to your Vercel frontend URL).

**Database → MongoDB Atlas**
1. Create a free cluster, add a database user, and allow network access from Render's IP range (or `0.0.0.0/0` for simplicity during setup).
2. Copy the connection string into `MONGO_URI`.

---

## 7. Testing

A real Jest + Supertest suite is included in `server/tests/`. Run it with:

```bash
cd server
npm test
```

**What's covered today:**
- `validators.test.ts` — Zod schemas for auth (register/login/forgot/reset) and resume/cover-letter generation reject bad input and apply correct defaults
- `export.test.ts` — PDF and DOCX renderers produce valid, non-empty output for all 6 templates, both with full content and with minimal/empty content
- `auth.test.ts` — register/login/me happy paths, duplicate email (409), invalid payload (422), wrong password (401), forgot-password generic response
- `resume.test.ts` — resume CRUD, ownership enforcement (user A cannot read/delete user B's resume → 404), `/resume/generate` validation and AI-mocked generation

**Note on `auth.test.ts` / `resume.test.ts`:** these spin up a real in-memory MongoDB via `mongodb-memory-server`, which downloads a MongoDB binary the first time it runs. This requires normal internet access; if you're running tests in a network-restricted environment, run `npm test -- tests/validators.test.ts tests/export.test.ts` to exercise the parts that need no database, or point `MONGO_URI` at a real local/Atlas instance and adapt `tests/setup.ts` accordingly.

**Still to add:**
- [ ] Frontend component tests (form validation errors render, wizard step navigation, protected-route redirect when logged out)
- [ ] API tests for cover-letter ownership and admin-route authorization (non-admin gets 403)
- [ ] Manual QA: dark mode persists across reload; PDF/DOCX downloads open correctly; rate limiting triggers after repeated AI calls; mobile layout at 375px width

---

## 8. Future Enhancements

- Google OAuth login
- Real email provider wired into `emailService.ts` (currently logs to console in dev)
- Markdown/TXT export
- Resume version history/diffing (the `version` field is tracked but not yet surfaced in the UI)
- Real-time autosave in the Resume Builder wizard (currently save-on-generate)
- AI-assisted "Rewrite bullet point" / "Suggest skills" inline actions during editing
- Interview question generator and career-advice AI feature
- Usage-based rate limiting per user (current limiter is IP-based)
- CI pipeline (lint + typecheck + test) on push
- Frontend component test coverage (currently only backend has automated tests)

---

## License

MIT — use freely, no attribution required.
