# Design Spec - Remove Settings from Sidebar

Remove the "Settings" navigation item from the application sidebar to simplify the user interface.

## 1. Research & Context
The sidebar navigation is managed in `src/components/organisms/Sidebar.tsx` using a `navItems` array. The "Settings" item is currently the last item in this array and uses the `Settings` icon from `lucide-react`.

## 2. Proposed Changes

### 2.1 Sidebar Navigation
- **File:** `src/components/organisms/Sidebar.tsx`
- **Change:** Remove the "Settings" object from the `navItems` array.
- **Cleanup:** Remove the unused `Settings` icon import from `lucide-react`.

## 3. Architecture & Data Flow
No changes to architecture or data flow. This is a purely visual/UI change.

## 4. Testing Strategy
- **Manual Verification:** Verify that the "Settings" link no longer appears in the sidebar.
- **Regression Check:** Ensure other navigation items (Dashboard, CV Management, Job Search) still function correctly and the sidebar layout remains intact.
