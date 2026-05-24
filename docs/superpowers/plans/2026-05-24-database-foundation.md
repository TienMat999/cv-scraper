# Database Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Setup PostgreSQL schema with `pgvector` and define SQLAlchemy models for CVs and Jobs.

**Architecture:** Use `init.sql` for initial schema setup and SQLAlchemy for ORM mapping.

**Tech Stack:** PostgreSQL, `pgvector`, SQLAlchemy.

---

### Task 1: Create Backend Directory Structure

**Files:**
- Create: `backend/db/`
- Create: `backend/models/`

- [ ] **Step 1: Create directories**
Run: `mkdir -p backend/db backend/models`
- [ ] **Step 2: Commit**
```bash
git add backend/
git commit -m "chore: setup backend directory structure"
```

### Task 2: Create SQL Initialization Script

**Files:**
- Create: `backend/db/init.sql`

- [ ] **Step 1: Write `init.sql`**
```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE cvs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    filename TEXT NOT NULL,
    raw_content TEXT,
    embedding vector(1536)
);

CREATE TABLE jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    embedding vector(1536)
);
```
- [ ] **Step 2: Commit**
```bash
git add backend/db/init.sql
git commit -m "feat: add SQL initialization script with pgvector"
```

### Task 3: Setup SQLAlchemy Session Management

**Files:**
- Create: `backend/db/session.py`

- [ ] **Step 1: Write `session.py`**
```python
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost/dbname")

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```
- [ ] **Step 2: Commit**
```bash
git add backend/db/session.py
git commit -m "feat: setup SQLAlchemy session management"
```

### Task 4: Define SQLAlchemy Models

**Files:**
- Create: `backend/models/database.py`

- [ ] **Step 1: Write `database.py`**
```python
import uuid
from sqlalchemy import Column, String, Text
from sqlalchemy.dialects.postgresql import UUID
from pgvector.sqlalchemy import Vector
from backend.db.session import Base

class CV(Base):
    __tablename__ = "cvs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    filename = Column(String, nullable=False)
    raw_content = Column(Text)
    embedding = Column(Vector(1536))

class Job(Base):
    __tablename__ = "jobs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title = Column(String, nullable=False)
    description = Column(Text)
    embedding = Column(Vector(1536))
```
- [ ] **Step 2: Commit**
```bash
git add backend/models/database.py
git commit -m "feat: define SQLAlchemy models for CV and Job"
```
