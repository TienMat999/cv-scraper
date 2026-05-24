# Design Doc: FastAPI Backend Scaffold for AI CV Intelligence Crawler

**Date:** 2026-05-24
**Topic:** Backend Scaffolding

## 1. Overview
Scaffold a FastAPI backend to handle CV uploads, management, and health checks. The backend will eventually integrate with PostgreSQL (pgvector) and OpenAI/Gemini for CV extraction.

## 2. Architecture
- **Framework:** FastAPI
- **Language:** Python 3.10+
- **Structure:** Modular design with domain separation.
- **CORS:** Configured for Next.js frontend on port 3000.

## 3. Components
### 3.1 `backend/main.py`
- Initializes FastAPI app.
- Configures `CORSMiddleware`.
- Includes routers from `api/`.
- Implements `/health` endpoint.

### 3.2 `backend/api/cv.py`
- `POST /cv/upload`: Handles file uploads (multipart/form-data).
- `GET /cv`: Lists uploaded CVs.

### 3.3 `backend/models/`
- `cv.py`: Placeholder SQLAlchemy model for CV metadata and vector storage.

### 3.4 `backend/schemas/`
- `cv.py`: Pydantic models for API request/response validation.

## 4. Dependencies
- `fastapi`, `uvicorn`: Web framework and server.
- `python-multipart`: For file uploads.
- `sqlalchemy`, `psycopg2-binary`: Database ORM and PostgreSQL driver.

## 5. Implementation Strategy
1. Create directory structure.
2. Create `requirements.txt`.
3. Implement `main.py` with CORS and basic routing.
4. Implement placeholder endpoints in `api/cv.py`.
5. Define basic models and schemas.

## 6. Success Criteria
- Backend starts successfully with `uvicorn`.
- `/health` returns 200 OK.
- Endpoints are visible in Swagger UI (`/docs`).
- CORS allows requests from `localhost:3000`.
