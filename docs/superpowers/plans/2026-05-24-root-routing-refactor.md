# Root Routing Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Flatten the Next.js app structure by moving all pages from the `(main)` route group to the root directory and consolidating layouts.

**Architecture:** Consolidate the `MainLayout` components (Sidebar, Header) directly into the `RootLayout` to simplify the component tree and remove the `(main)` route group.

**Tech Stack:** Next.js (App Router), React, TailwindCSS.

---

### Task 1: Migration Agent - Move Pages to Root

**Files:**
- Modify: `src/app/` (Move directories from `(main)` here)

- [ ] **Step 1: Move all subdirectories from (main) to src/app**
Run: `mv src/app/\(main\)/cv-analysis src/app/ && mv src/app/\(main\)/cv-management src/app/ && mv src/app/\(main\)/jobs src/app/ && mv src/app/\(main\)/settings src/app/ && mv src/app/\(main\)/upload src/app/`

- [ ] **Step 2: Move the main page to src/app**
Run: `mv src/app/\(main\)/page.tsx src/app/page.tsx`

- [ ] **Step 3: Commit migration**
Run: `git add src/app/ && git commit -m "refactor: move pages from (main) group to root"`

### Task 2: Layout Agent - Consolidate Layouts

**Files:**
- Modify: `src/app/layout.tsx`
- Delete: `src/app/(main)/layout.tsx`

- [ ] **Step 1: Update Root Layout with Sidebar and Header**
Update `src/app/layout.tsx` to include the wrapper from `src/app/(main)/layout.tsx`.

```tsx
import type { Metadata } from "next";
import { Inter, Hanken_Grotesk, Geist } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/organisms/Sidebar";
import { Header } from "@/components/organisms/Header";
import { StoreProvider } from "@/store/StoreProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI CV Intelligence Crawler",
  description: "Manage and upload CVs with AI-driven insights",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hanken.variable} ${geist.variable} h-full antialiased dark`}
    >
      <body className="h-full bg-background text-foreground selection:bg-primary/30">
        <StoreProvider>
          <div className="flex min-h-screen bg-background text-foreground font-inter">
            <Sidebar />
            <div className="flex-1 ml-sidebar">
              <Header />
              {children}
            </div>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Delete the old layout and empty (main) folder**
Run: `rm src/app/\(main\)/layout.tsx && rmdir src/app/\(main\)`

- [ ] **Step 3: Commit layout changes**
Run: `git add src/app/layout.tsx && git commit -m "refactor: consolidate root layout"`

### Task 3: Cleanup Agent - Component Audit

**Files:**
- Modify: `src/components/**`
- Modify: `src/app/**`

- [ ] **Step 1: Search for any hardcoded (main) paths**
Run: `grep -r "(main)" src/`

- [ ] **Step 2: Remove any redundant "routing instances" if found**
(Based on user request, check for any components that were specifically wrapping content in a way that is now handled by the root layout).

- [ ] **Step 3: Run build to verify integrity**
Run: `npm run build`

- [ ] **Step 4: Commit cleanup**
Run: `git commit -am "refactor: cleanup redundant routing logic"`
