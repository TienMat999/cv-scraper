# CV Management Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a smart CV management dashboard with AI matching.

**Architecture:** 3-tier system with Next.js frontend, FastAPI backend, and PostgreSQL + pgvector for AI-driven matching.

**Tech Stack:** Next.js, FastAPI, PostgreSQL, pgvector, OpenAI/Gemini.

---

## Sub-project 1: Frontend (Next.js)
**Agent Role:** Frontend Expert

### Task 1: Setup Layout and Sidebar
**Files:**
- Create: `src/components/Sidebar.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create `src/components/Sidebar.tsx`**
```tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle, LayoutDashboard, FileText, Settings } from 'lucide-react';

export function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 h-screen p-4 flex flex-col border-r border-slate-800">
      <div className="text-xl font-bold text-white mb-8">Nexus Intelligence</div>
      <nav className="flex-1 space-y-2">
        <Link href="/cv-management" className="flex items-center space-x-2 text-slate-300 hover:text-white p-2 rounded hover:bg-slate-800">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        <Link href="/cvs" className="flex items-center space-x-2 text-slate-300 hover:text-white p-2 rounded hover:bg-slate-800">
          <FileText size={20} />
          <span>My CVs</span>
        </Link>
      </nav>
      <Link href="/upload">
        <Button className="w-full justify-start space-x-2 bg-blue-600 hover:bg-blue-700">
          <PlusCircle size={20} />
          <span>Add CV</span>
        </Button>
      </Link>
    </div>
  );
}
```
- [ ] **Step 2: Integrate Sidebar in `src/app/layout.tsx`**

### Task 2: Implement CV Management Page
**Files:**
- Create: `src/app/cv-management/page.tsx`
- Create: `src/components/CVCard.tsx`
- Create: `src/components/JobMatchCard.tsx`

- [ ] **Step 1: Create `src/components/CVCard.tsx` for displaying CV items.**
- [ ] **Step 2: Create `src/components/JobMatchCard.tsx` for displaying job matches.**
- [ ] **Step 3: Implement the main dashboard in `src/app/cv-management/page.tsx`.**

---

## Sub-project 2: Backend (FastAPI)
**Agent Role:** Backend Expert

### Task 3: CV and Job API Endpoints
**Files:**
- Create: `backend/api/cvs.py`
- Create: `backend/models/cv.py`
- Create: `backend/schemas/cv.py`

- [ ] **Step 1: Define SQLAlchemy models in `backend/models/cv.py`.**
- [ ] **Step 2: Define Pydantic schemas in `backend/schemas/cv.py`.**
- [ ] **Step 3: Implement CRUD for CVs in `backend/api/cvs.py`.**

---

## Sub-project 3: AI & Database
**Agent Role:** AI/DB Specialist

### Task 4: pgvector Integration and Search
**Files:**
- Create: `backend/db/migrations/001_vector_setup.sql`
- Create: `backend/db/vector_search.py`

- [ ] **Step 1: Set up pgvector extension and create tables with embedding columns.**
- [ ] **Step 2: Implement vector search query using `pgvector` operators.**

### Task 5: AI Processing Logic
**Files:**
- Create: `backend/api/ai.py`

- [ ] **Step 1: Implement text extraction from PDF.**
- [ ] **Step 2: Integrate with OpenAI/Gemini for embedding generation.**
