# PathPilot AI — Career & Skill Development Platform

Full-stack student career planning application built with Next.js 14, React, Tailwind CSS, MongoDB and Google Gemini.

## Features
- Registration/login with bcrypt password hashing and HTTP-only JWT session cookie
- Dashboard and career assessment
- Gemini AI personalized learning roadmap generation
- MongoDB roadmap CRUD: create, read, update completion/title, delete
- AI skill gap analysis
- AI project idea generator
- AI resume wording assistant (prompt explicitly prohibits invented facts)
- React Context API for shared authentication state
- Responsive navigation and mobile layout
- Zod input validation; Gemini key remains server-side

## Requirements
Node.js 18.17+ (20 LTS recommended), npm, MongoDB Atlas/local MongoDB, Google Gemini API key.

## Setup
1. Extract ZIP and open folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` (PowerShell: `Copy-Item .env.example .env.local`).
4. Configure `MONGODB_URI`, `MONGODB_DB`, `JWT_SECRET` (32+ random characters), `GEMINI_API_KEY`, `GEMINI_MODEL`, `NEXT_PUBLIC_APP_URL`.
5. Run `npm run dev` and open http://localhost:3000.
6. Register an account and explore the dashboard.

## MongoDB Atlas
Create a free cluster, database user and allow your development IP in Network Access. Copy the Node.js connection string into `MONGODB_URI`; URL-encode special characters in the password. The `users` and `roadmaps` collections are created on first write.

## Gemini
Create an API key at https://aistudio.google.com/ and add it to `.env.local`. Set `GEMINI_MODEL` to a model available to your account. AI routes run on the server. If the key is absent, AI features return a setup error.

## Commands
- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — production server

## API routes
Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`.
Roadmaps: `GET/POST /api/roadmaps`, `PATCH/DELETE /api/roadmaps/:id`.
AI: `POST /api/ai/roadmap`, `/api/ai/skills`, `/api/ai/projects`, `/api/ai/resume`.

All roadmap and AI endpoints require a signed-in session.

## Vercel deployment
Push the project to GitHub, import it into Vercel, and add every `.env.local` variable in Vercel Project Settings → Environment Variables. Configure MongoDB Atlas network access for deployment and deploy. Never commit `.env.local` or expose API keys. Rotate keys immediately if accidentally published.

## Demo sequence
Register → Career Assessment → Generate and save AI roadmap → Dashboard → Skill Gap Analyzer → Project Ideas → Resume Assistant → show mobile responsive view. Explain Context API, hooks, API routes, MongoDB collections, validation, password hashing and server-side AI integration.

## Important limitations
- This is an educational project starter, not a production hiring/advisory service.
- AI output may be inaccurate. Verify recommendations and resources.
- Resume suggestions must be checked for factual accuracy.
- Assessment preferences are stored in browser localStorage; roadmaps and accounts are stored in MongoDB.
- Resume text is not persisted by this starter.
- A public production service should add rate limiting, email verification, password reset, CSRF/origin protections, monitoring, database indexes, privacy policy and abuse controls.
