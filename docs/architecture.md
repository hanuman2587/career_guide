# Study Career Guide — System Architecture (Phase 1)

## 1. System Overview

Study Career Guide is structured as a modular three-tier full-stack platform:

1. **Client Layer (`frontend/`)**: Single-page React application built with Vite, styled with Tailwind CSS, animated with Framer Motion, routed with React Router DOM, and state-managed with Redux Toolkit.
2. **Application & API Layer (`backend/`)**: Node.js + Express REST API handling JWT authentication, role-based access control (`student`, `admin`), profile/onboarding management, academic catalog CRUD, saved items, application tracking, and proxied AI requests.
3. **AI & Retrieval Layer (`ai-service/` + Gemini API)**: Google Gemini integration for career guidance and roadmap generation, evolving into a FastAPI + LangChain + ChromaDB RAG service grounded in verified platform documents.
4. **Data Layer (MongoDB Atlas + Mongoose)**: 12 normalized collections (`users`, `studentProfiles`, `colleges`, `courses`, `careers`, `exams`, `savedColleges`, `savedCareers`, `applications`, `chatHistory`, `contactMessages`, `passwordResets`).

## 2. Frontend Architecture (`frontend/src/`)

- `routes/`: Centralized route configuration separating public routes, protected student routes, and protected admin routes.
- `redux/`: Global state slices (auth session, UI state, student profile/saved items) configured in a central Redux store.
- `services/`: Axios HTTP client instance with interceptors and domain service modules (`authService`, `collegeService`, `courseService`, `careerService`, `aiService`).
- `components/`:
  - `common/`: Reusable UI primitives (buttons, badges, loaders, empty states, animated backgrounds).
  - `layout/`: Public navbar/footer, Student dashboard sidebar shell, Admin dashboard sidebar shell.
  - `forms/`: Validated form controls and multi-step onboarding inputs.
  - `cards/`: Course, college, career, and exam cards.
- `pages/`: Feature-grouped page modules (`Home`, `About`, `Contact`, `Auth`, `Education`, `Courses`, `Careers`, `Colleges`, `Student`, `Admin`, `AI`).
- `hooks/` & `utils/`: Custom React hooks (reduced-motion preference, auth helpers) and pure helper utilities.

## 3. Design System Direction

- **Palette**: Deep Navy (`#070B19` / `#0F172A`), Indigo (`#4F46E5`), Electric Blue (`#2563EB`), Violet (`#7C3AED`), and Soft White (`#F8FAFC`).
- **Motion**: GPU-accelerated Framer Motion transitions and ambient gradient orbs that respect `prefers-reduced-motion`.
- **Security Boundaries**: All Gemini API keys, JWT secrets, and admin authorizations live strictly in `backend/` and `ai-service/` — never in `frontend/`.
