# Study Career Guide

Full-stack personalized education and career guidance portal built with **React + Vite + Tailwind CSS v4 + Redux Toolkit**, **Node.js + Express 5 + MongoDB Atlas**, and a **Python FastAPI + LangChain + ChromaDB** RAG microservice.

## Architecture

- `frontend/`: React 19, Vite, Tailwind CSS v4, Redux Toolkit, Framer Motion, Lucide Icons, Light/Dark theme (`ThemeContext` + `localStorage`).
- `backend/`: Express 5 REST API, Mongoose ODM (MongoDB Atlas), JWT + Google OAuth (`google-auth-library`), Role-Based Access Control (`student` / `admin`), automatic catalog seeding.
- `ai-service/`: Python FastAPI + LangChain + ChromaDB RAG service for grounded academic, college, exam, and career guidance.

## Environment Variables

### `backend/.env`
- `PORT=5000`
- `MONGODB_URI=<your-mongodb-atlas-uri>`
- `JWT_SECRET=<your-jwt-secret>`
- `GOOGLE_CLIENT_ID=<your-google-oauth-web-client-id>`
- `FRONTEND_URL=http://localhost:5173`
- `AI_SERVICE_URL=http://127.0.0.1:8000`
- `GEMINI_API_KEY=<optional-gemini-api-key>`

### `frontend/.env`
- `VITE_API_URL=http://localhost:5000/api`
- `VITE_GOOGLE_CLIENT_ID=<your-google-oauth-web-client-id>`

## Running Locally

### 1. Backend API
```bash
npm --prefix backend install
npm --prefix backend run seed:admin   # optional: creates admin@studycareerguide.edu
npm --prefix backend start
```

### 2. Frontend App
```bash
npm --prefix frontend install
npm --prefix frontend run dev
```

### 3. Python AI RAG Service (Optional)
```bash
pip install -r ai-service/requirements.txt
python ai-service/embeddings/ingest.py
uvicorn app.main:app --app-dir ai-service --host 127.0.0.1 --port 8000
```

> Note: If the Python RAG service or `GEMINI_API_KEY` is not running, `/api/ai/chat` automatically falls back to a MongoDB-grounded response mode (`db-grounded`).

## Verification

- `npm --prefix frontend run lint` (`oxlint`): 0 errors
- `npm --prefix frontend run build` (`vite build`): passes
- End-to-end API suite: `node verify_all.mjs` verified Atlas health, 15 courses, 31 colleges (22 in Telangana), 14 careers, 8 exams, registration, forgot/reset password, saved items, applications, learning progress, AI chat & history, and admin RBAC.
