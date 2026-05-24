# Spec: Quản lý & Tải CV thông minh Implementation

## 1. Overview
This project implements a smart CV management and job matching dashboard based on a Stitch design. Users can manage their CVs, upload new ones, and see AI-powered job matches.

## 2. Architecture
- **Frontend:** Next.js (TypeScript) with TailwindCSS and shadcn/ui.
- **Backend:** Python (FastAPI).
- **Database:** PostgreSQL with `pgvector` for semantic search.
- **AI:** OpenAI/Gemini for extraction and embeddings.

## 3. Components & Responsibility

### Subagent 1: Frontend (Next.js)
- **Routes:**
  - `/cv-management`: Main dashboard page.
  - `/upload`: Upload CV page (Add CV button target).
- **Features:**
  - Sidebar navigation.
  - CV card list with status indicators.
  - Job match cards with "Match Score" and AI-generated reasonings.
  - Responsive design matching the "Nexus Intelligence" theme.

### Subagent 2: Backend (FastAPI)
- **API Endpoints:**
  - `GET /api/cvs`: Retrieve user's CV metadata.
  - `POST /api/cvs/upload`: Handle file upload and trigger processing.
  - `GET /api/jobs/matches`: Return jobs sorted by vector similarity to a given CV.
- **Models:**
  - `CV`: id, title, upload_date, status.
  - `Job`: id, title, description, company.

### Subagent 3: AI & Database
- **Database Schema:**
  - Table `cvs`: `id`, `user_id`, `text_content`, `embedding` (vector).
  - Table `jobs`: `id`, `title`, `description`, `embedding` (vector).
- **AI Logic:**
  - Text extraction from PDF/Docx.
  - Embedding generation using OpenAI/Gemini.
  - Semantic matching using cosine similarity in pgvector.

## 4. Integration
- Frontend calls Backend via standard `fetch` or `axios`.
- Backend interacts with PostgreSQL and AI APIs.
- Navigation logic: Clicking "Add CV" in Sidebar redirects to `/upload`.

## 5. Success Criteria
- [ ] Users can navigate to the CV Management dashboard.
- [ ] Users can see a list of their CVs.
- [ ] Clicking "Add CV" navigates to the upload page.
- [ ] Backend provides mock or real data for CVs and Matches.
