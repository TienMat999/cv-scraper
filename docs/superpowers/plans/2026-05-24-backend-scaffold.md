# Backend Scaffolding Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a modular FastAPI backend with initial endpoints for CV management and health checks.

**Architecture:** Modular FastAPI using `APIRouter` for domain separation (CV management). CORS is configured for the Next.js frontend on port 3000.

**Tech Stack:** Python, FastAPI, SQLAlchemy, Pydantic, Uvicorn, python-multipart.

---

### Task 1: Project Structure and Requirements

**Files:**
- Create: `backend/requirements.txt`
- Create: `backend/api/__init__.py`
- Create: `backend/models/__init__.py`
- Create: `backend/schemas/__init__.py`

- [ ] **Step 1: Create requirements.txt**
- [ ] **Step 2: Create directory structure and init files**
- [ ] **Step 3: Commit**

---

### Task 2: Main Application and Health Check

**Files:**
- Create: `backend/main.py`
- Create: `backend/tests/test_main.py`

- [ ] **Step 1: Write the failing test for health check**
- [ ] **Step 2: Run test to verify it fails**
- [ ] **Step 3: Implement main.py with CORS and health check**
- [ ] **Step 4: Run test to verify it passes**
- [ ] **Step 5: Commit**

---

### Task 3: CV Schemas and Models

**Files:**
- Create: `backend/schemas/cv.py`
- Create: `backend/models/cv.py`

- [ ] **Step 1: Define CV Pydantic schemas**
- [ ] **Step 2: Define CV SQLAlchemy models (placeholder)**
- [ ] **Step 3: Commit**

---

### Task 4: CV API Endpoints

**Files:**
- Create: `backend/api/cv.py`
- Modify: `backend/main.py`
- Create: `backend/tests/test_cv.py`

- [ ] **Step 1: Write tests for CV endpoints**
- [ ] **Step 2: Implement CV API Router**
- [ ] **Step 3: Include CV Router in main.py**
- [ ] **Step 4: Run tests to verify they pass**
- [ ] **Step 5: Commit**
