# Music Player Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete Music Player & YouTube Converter frontend using Next.js App Router, Atomic Design, Zustand, and Howler.js, with Capacitor support.

**Architecture:** Atomic Design (Atoms -> Molecules -> Organisms -> Templates). Centralized state with Zustand and logic separation using custom hooks. App Router with route groups for Auth and Main features.

**Tech Stack:** Next.js, TailwindCSS, shadcn/ui, Zustand, Howler.js, Axios, Capacitor.

---

### Task 1: Project Structure & Base Setup

**Files:**
- Create: `src/components/atoms/.gitkeep`
- Create: `src/components/molecules/.gitkeep`
- Create: `src/components/organisms/.gitkeep`
- Create: `src/components/templates/.gitkeep`
- Create: `src/hooks/.gitkeep`
- Create: `src/store/.gitkeep`
- Create: `src/services/.gitkeep`
- Create: `src/types/.gitkeep`
- Modify: `package.json`

- [ ] **Step 1: Install core dependencies**
Run: `npm install zustand howler lucide-react axios @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios`
- [ ] **Step 2: Initialize project folders**
Run: `mkdir -p src/components/{atoms,molecules,organisms,templates} src/hooks src/store src/services src/types src/lib`
- [ ] **Step 3: Setup basic constants**
Create `src/lib/constants.ts` with API URL and default settings.
- [ ] **Step 4: Commit**
`git add . && git commit -m "chore: initial folder structure and dependencies"`

---

### Task 2: Base UI Atoms (shadcn/ui)

**Files:**
- Create: `src/components/atoms/Button.tsx`
- Create: `src/components/atoms/Slider.tsx`
- Create: `src/components/atoms/ProgressBar.tsx`
- Create: `src/components/atoms/Spinner.tsx`

- [ ] **Step 1: Setup shadcn/ui**
Run: `npx shadcn-ui@latest init` (Follow defaults: Slate, CSS Variables).
- [ ] **Step 2: Add essential components**
Run: `npx shadcn-ui@latest add button slider progress badge avatar input`
- [ ] **Step 3: Refactor shadcn components to Atoms**
Move or wrap shadcn components into `src/components/atoms/`.
- [ ] **Step 4: Create Spinner atom**
Implement a simple SVG spinner in `src/components/atoms/Spinner.tsx`.
- [ ] **Step 5: Verify & Commit**
`git add . && git commit -m "feat: setup shadcn and base atoms"`

---

### Task 3: State Management (Zustand)

**Files:**
- Create: `src/store/playerStore.ts`
- Create: `src/store/libraryStore.ts`

- [ ] **Step 1: Implement playerStore**
Define state: `currentSong`, `isPlaying`, `queue`, `volume`, `progress`.
Define actions: `setSong`, `togglePlay`, `setVolume`, `updateProgress`.
- [ ] **Step 2: Implement libraryStore**
Define state: `songs`, `playlists`.
Define actions: `setSongs`, `addSong`, `removeSong`.
- [ ] **Step 3: Commit**
`git add src/store && git commit -m "feat: setup zustand stores"`

---

### Task 4: Audio Logic (usePlayer Hook)

**Files:**
- Create: `src/hooks/usePlayer.ts`

- [ ] **Step 1: Implement usePlayer with Howler.js**
Setup `Howl` instance management. Sync `isPlaying`, `duration`, and `seek` with `playerStore`.
- [ ] **Step 2: Handle playback events**
`onplay`, `onpause`, `onend` (auto-next), `onseek`.
- [ ] **Step 3: Commit**
`git add src/hooks/usePlayer.ts && git commit -m "feat: implement usePlayer hook with howler.js"`

---

### Task 5: Molecules & Layout Organisms

**Files:**
- Create: `src/components/molecules/PlayerControls.tsx`
- Create: `src/components/organisms/PlayerBar.tsx`
- Create: `src/app/(main)/layout.tsx`

- [ ] **Step 1: Create PlayerControls**
Buttons for Prev, Play/Pause, Next, Shuffle, Repeat.
- [ ] **Step 2: Create PlayerBar organism**
Combine `SongCard` (mini), `PlayerControls`, `ProgressBar`, and `VolumeControl`.
- [ ] **Step 3: Setup (main) Layout**
Create a layout with `Sidebar` (Desktop), `BottomNav` (Mobile), and the `PlayerBar` fixed at the bottom.
- [ ] **Step 4: Commit**
`git add . && git commit -m "feat: implement main layout and player bar"`

---

### Task 6: Main Pages & YouTube Convert Logic

**Files:**
- Create: `src/app/(main)/page.tsx`
- Create: `src/hooks/useConvert.ts`
- Create: `src/components/organisms/ConvertPanel.tsx`

- [ ] **Step 1: Implement useConvert hook**
Handle YouTube URL submission, progress polling from API.
- [ ] **Step 2: Build ConvertPanel**
Input field + Convert button + Progress display.
- [ ] **Step 3: Build Home Page**
Combine `ConvertPanel` and a featured `SongList`.
- [ ] **Step 4: Commit**
`git add . && git commit -m "feat: implement youtube convert and home page"`

---

### Task 7: PWA & Capacitor Integration

**Files:**
- Create: `public/manifest.json`
- Modify: `next.config.ts`
- Modify: `capacitor.config.ts`

- [ ] **Step 1: Setup PWA Manifest**
Define icons, theme colors, and start URL.
- [ ] **Step 2: Configure Capacitor**
Run: `npx cap init [app-name] [app-id]`. Sync with Next.js build output.
- [ ] **Step 3: Verify Mobile Build**
Run: `npm run build && npx cap sync`.
- [ ] **Step 4: Commit**
`git add . && git commit -m "feat: add PWA and Capacitor support"`
