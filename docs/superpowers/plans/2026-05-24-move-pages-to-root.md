# Migration: Move Pages to Root Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Flatten the Next.js app structure by moving pages from the `(main)` route group to the root `src/app/` directory.

**Architecture:** Moving directories and `page.tsx` from `src/app/(main)/` to `src/app/`. This removes the `(main)` route group from the URL structure (though route groups are already transparent in URLs, this simplifies the file structure).

**Tech Stack:** Next.js, Shell (rtk mv).

---

### Task 1: Move Directories

**Files:**
- Modify: `src/app/` (Move directories from `(main)`)

- [ ] **Step 1: Move cv-analysis**
Run: `rtk mv "src/app/(main)/cv-analysis" src/app/`

- [ ] **Step 2: Move cv-management**
Run: `rtk mv "src/app/(main)/cv-management" src/app/`

- [ ] **Step 3: Move jobs**
Run: `rtk mv "src/app/(main)/jobs" src/app/`

- [ ] **Step 4: Move settings**
Run: `rtk mv "src/app/(main)/settings" src/app/`

- [ ] **Step 5: Move upload**
Run: `rtk mv "src/app/(main)/upload" src/app/`

### Task 2: Move Root Page

**Files:**
- Modify: `src/app/page.tsx` (Move from `(main)/page.tsx`)

- [ ] **Step 1: Move page.tsx**
Run: `rtk mv "src/app/(main)/page.tsx" src/app/page.tsx`

### Task 3: Verification & Commit

- [ ] **Step 1: Verify file structure**
Run: `rtk ls -F src/app/ && rtk ls -F "src/app/(main)/"`
Expected: Subdirectories and `page.tsx` are in `src/app/`. `(main)/` only contains `layout.tsx`.

- [ ] **Step 2: Commit changes**
Run: `git add src/app/ && git commit -m "refactor: move pages from (main) group to root"`
