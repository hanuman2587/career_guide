# Study Career Guide — Project Progress

Updated: 2026-12-04

## Current project phase

Phase 2 (reusable UI and student onboarding) remains in progress. This update completes the existing onboarding-to-dashboard flow and the education/catalog screens already linked from the application. No later project phase has been started.

## Approved work completed

### Backend restoration and authentication

- The frontend API base URL is `http://localhost:5000/api`, matching the Express routes. The existing CORS configuration allows the Vite origin at `http://localhost:5173`.
- The API was unavailable because no backend process was listening on port 5000. Starting `npm start` at the workspace root fails because the root has no `package.json`; start it from `backend/`.
- The configured MongoDB target is local (`127.0.0.1:27017`), where no MongoDB service was listening. The API waits for MongoDB before listening.
- The development fallback now uses the installed MongoDB binary with persistent files at `backend/.data/mongodb` by default. It runs only when enabled, outside production, and when `MONGO_URI` points to localhost. A failed remote MongoDB connection still fails startup rather than silently switching databases.
- The previous `ALLOW_IN_MEMORY_DB=true` setting remains supported for compatibility. New configuration uses `ALLOW_LOCAL_MONGO_FALLBACK` and `MONGO_DATA_DIR`.
- Email/password registration, login, JWT protection, logout/revocation, and current-user routes remain in place.

### Student onboarding

- Added the protected `PUT /api/students/onboarding` endpoint with server-side input validation.
- Student profile storage now covers the fields already collected by the onboarding UI, including name, education level/course/stream, location, interests, goals, and preferred language.
- Completing onboarding updates the student's name, completion status, and profile completion, then returns the saved profile.
- The onboarding page loads saved data when opened, displays API errors, and updates the current session after saving.
- Dashboard/catalog routes now read the saved student profile when Redux preview data is unavailable. Logout clears the preview state so it cannot leak between accounts.

### Existing education and catalog flow

- The public Education Explorer and the student Education, Courses, Colleges, Careers, and Study Resources routes now reuse the existing education catalog and UI sections.
- These are curated project examples, not live search results or verified admissions data. No AI, saved-items, application-tracking, or admin features were added.

### Authentication preparation

- Existing LoginPage and RegisterPage layouts and email/password methods were preserved.
- The current API response (`token` and `user`) and shared Redux session handling provide a suitable base for another provider.
- Google OAuth, Google credentials, and provider-specific account linking have **not** been implemented.

## Remaining work / configuration

- The local development database is durable on this machine, but it is not MongoDB Atlas. For shared or deployed data, configure a valid `MONGO_URI` for the intended database and its network access; do not commit `.env` or secrets.
- `backend/.env.example` documents the local fallback variables. `backend/.data/` and `backend/.env` are ignored.
- The forgot-password, About, Contact, admin dashboard, AI assistant, saved items, applications, and settings routes remain placeholders. They are outside the approved onboarding/catalog flow and were intentionally left for their corresponding future work.
- Google sign-in remains pending explicit approval and Google Cloud configuration.

## Verification performed

- Backend started using the project's existing development configuration; `/api/health` returned HTTP 200 with `database: connected`.
- CORS preflight from `http://localhost:5173` succeeded.
- API integration checks passed for registration, valid/invalid email-password login, onboarding validation and save, profile read-back, logout token revocation, and login again.
- Onboarding data survived a backend restart and logout/re-login in the persistent test database.
- Browser checks passed for registration, onboarding completion, dashboard redirection, form rehydration after re-login, education/catalog routes, and the user-facing backend-unavailable message.
- A simulated unreachable remote MongoDB URI failed startup without triggering the localhost fallback.
- Frontend lint completed with two existing warnings in `Footer.jsx` and `Sidebar.jsx`. The production build passed with the existing large-chunk advisory.
- Backend JavaScript syntax checks passed.

## Files changed

- `README.md`
- `PROJECT_PROGRESS.md`
- `backend/.env.example`
- `backend/.gitignore`
- `backend/config/db.js`
- `backend/models/StudentProfile.js`
- `backend/routes/studentRoutes.js`
- `backend/server.js`
- `backend/validators/studentValidator.js`
- `frontend/src/components/dashboard/DashboardLayout.jsx`
- `frontend/src/components/onboarding/StudentOnboarding.jsx`
- `frontend/src/pages/Home/EducationExplorerPage.jsx`
- `frontend/src/pages/Student/StudentCatalogPage.jsx`
- `frontend/src/pages/Student/StudentDashboard.jsx`
- `frontend/src/redux/authSlice.js`
- `frontend/src/routes/AppRoutes.jsx`
