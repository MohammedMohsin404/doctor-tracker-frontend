# Doctor Tracker — Frontend

## Description
Doctor Tracker is a secure Next.js admin portal for managing doctors and their patients, with a chart dashboard, searchable/filterable/paginated tables, full patient CRUD, and Google/email sign-up gated by superadmin approval — built for the Care Guide BD frontend-focused full-stack task.

## Live demo
- Frontend: https://doctor-tracker-frontend-virid.vercel.app
- Backend API: https://doctor-tracker-backend-wine.vercel.app (health: /api/health)

## Demo credentials (superadmin)
- Email: `admin@doctortracker.demo`
- Password: shared privately with the submission (not stored in this repository)

## Authentication & approval flow
- Sign up with Google or email/password at `/signup`; new accounts are created as **pending**.
- Pending or rejected users cannot sign in — they see a clear approval-status message.
- The demo account above is the **superadmin**: sign in with it and open **User Approvals** to approve or reject sign-ups. Approved users can then sign in with Google or email.

## Setup Guide
1. Start the backend first (see backend repo), default `http://localhost:5000`.
2. `npm install`
3. Copy `.env.example` to `.env.local`; set `NEXT_PUBLIC_API_URL` to the backend URL and `NEXT_PUBLIC_GOOGLE_CLIENT_ID` to your Google OAuth web client ID (authorized JavaScript origin: your frontend URL).
4. `npm run dev` → `http://localhost:3000` (redirects to login/dashboard).
5. Production: `npm run build && npm start`.

## System Architecture
Next.js App Router pages (`/login`, `/dashboard`, `/doctors`, `/doctors/[id]`, `/patients`) → shared `lib/api.js` fetch client (attaches JWT, handles 401) → Express REST API → MongoDB. Reusable `Shell` (auth guard + nav), `Pagination`, `Modal`, and loading/empty/error states keep pages consistent. Charts use Recharts fed by the `/api/dashboard` aggregation endpoint.

## Technical Decisions
1. **Server-side search/filter/pagination:** the UI sends query params and renders one page at a time, so the browser never downloads the whole dataset and re-renders stay small — matching the indexed backend queries.
2. **JWT in localStorage + route guard over cookie sessions:** frontend and API are separate Vercel deployments and cross-origin; a Bearer token avoids cross-site cookie/CORS complexity for this admin tool, with 401s forcing re-login. Trade-off noted: httpOnly cookies would be stronger against XSS in a production healthcare system.

## Visual Evidence
![Dashboard (desktop)](public/screenshots/dashboard-desktop.png)

![Doctors (desktop)](public/screenshots/doctors-desktop.png)

![Dashboard (mobile)](public/screenshots/dashboard-mobile.png)


