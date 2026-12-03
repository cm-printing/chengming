# Spec: Motion-Powered Modular Header, Seamless Full-Width Mega Menu & Mobile Drill-Down Drawer

> **Status**: Approved — Ready for Implementation
> **Target Branch**: `ui/frontend-revamp` (branched from `dev`, building on `docs/specs/header-logo-and-nav-revamp.md`)
> **Scope**: Frontend Navigation Architecture, Motion Animation System, Component Modularization (`DesktopNav` / `MobileNav` / `NavItem`)

---

## 1. Objective & Design Principles

### Problems Solved
1. **Split NavItem Primitives**: Previously, top-level navigation split across two incompatible `@base-ui/react/navigation-menu` primitives (`NavigationMenuLink` as `<a>` for direct links vs `NavigationMenuTrigger` as `<button>` for dropdowns), causing:
   - Dropdown top-level items (`Products`, `Machinery`, `Insights`) could not be clicked directly to navigate to their landing pages (`/products`, `/machines`, `/insight`).
   - Inconsistent underline animations and mismatched line thicknesses (`1px` hover slide on single links, `2px` static active bar, no hover underline on dropdown triggers).
2. **Monolithic `Header.tsx` (~730 lines)**: Desktop nav, dropdown content, language switcher, CTA, and mobile drawer were all embedded in a single file, harming readability and maintainability.
3. **Floating Popover vs Seamless Mega Panel**: Base UI's floating popover card visually detached from the Header instead of growing seamlessly out of the full-width top bar.
4. **Mobile Sheet Animation & Information Density**: Mobile drawer previously used CSS transitions and dumped all Level-2 sub-menus expanded at once, creating visual clutter on small screens.

### Core Architecture Goals
1. **Adopt `motion` (`motion/react`)**:
   - Install `motion` (React 19 native, tree-shakeable) and wrap the Header tree in `<MotionConfig reducedMotion="user">` to respect `prefers-reduced-motion` globally.
2. **Component-First Modular Directory (`src/components/layout/header/`)**:
   - Split navigation cleanly into focused, single-responsibility components, separating **PC (`DesktopNav`)** and **Mobile (`MobileNav`)** completely while keeping `src/components/layout/Header.tsx` as a thin orchestrator shell (preserving `import { Header } from "@/components/layout/Header"` with zero breaking changes).
3. **Unified `<NavItem />` Primitive**:
   - Every top-level nav item renders as a semantic `<a href={...}>` — clicking `Products` navigates straight to `/products`, clicking `Machinery` goes to `/machines`, clicking `Insights` goes to `/insight`, while hovering/focusing reveals the full-width mega panel.
   - Unified **`2px` (`h-0.5`)** underline thickness across ALL hover, dropdown-open, and active states: each item independently animates **left → right grow (`origin-left`, `scaleX: 0 → 1`)** on enter and **left → right shrink (`origin-right`, `scaleX: 1 → 0`)** on leave with a velvety `cubic-bezier(0.65, 0, 0.35, 1)` ease-in-out curve (`0.35s`), while the active route keeps its `2px` underline steady without interference.
4. **Seamless Growing Full-Width Desktop Mega Menu (`DesktopMegaMenu`)**:
   - Hovering a dropdown NavItem smoothly forces the Header into a solid surface (including on the transparent homepage hero) and grows a **100% viewport-width** drawer flush beneath the Header bottom edge (`top-full inset-x-0`) using the same **`cubic-bezier(0.65, 0, 0.35, 1)` ease-in-out** curve (`0.35s`), accompanied by a soft dimmed page backdrop (`z-30`).
   - Switching horizontally across `Products` → `Machinery` → `Insights` morphs panel height and crossfades content in-place without flickering or collapsing.
   - Inside the full-width bar, content sits within a centered editorial container (`max-w-7xl mx-auto`) with a left overview/summary rail ("View All →") and right multi-column link grid.
5. **Full-Screen Motion Mobile Sheet with In-Place Accordion (`MobileNav`)**:
   - Keep `@base-ui/react/dialog` (`Dialog.Root` + `Dialog.Portal keepMounted`) exclusively for accessibility (focus trap, ESC dismissal, body scroll lock, `aria-modal`, `Dialog.Title`).
   - Hand 100% of visual animation to `motion/react` (`AnimatePresence` + `motion.div`): full-viewport Sheet (`inset-0 w-screen h-dvh`) sliding smoothly from right (`x: 100% → 0 → 100%`) using **`cubic-bezier(0.65, 0, 0.35, 1)` ease-in-out** (`0.38s`).
   - Open directly to a clean **Level-1 menu list** (6 items only); tapping a dropdown item **expands its sub-menu in-place via a single-open mutex accordion** (`height: 0 → auto`, `opacity: 0 → 1`, `0.32s ease-in-out`) with a `180°` rotating chevron and a top `"View All →"` direct link — staying on the same menu view instead of jumping to a secondary screen.

---

## 2. File & Component Architecture

```text
src/components/layout/
├── Header.tsx                       # Thin orchestrator (~120 lines): scroll/transparent state,
│                                    #   mega-menu open sync, 3-column shell, MotionConfig wrapper
├── ThemeToggle.tsx                  # Existing borderless ghost ThemeToggle (unchanged API)
├── Footer.tsx                       # Existing Footer (unchanged)
└── header/
    ├── nav-utils.ts                 # Shared pure helpers: normalizePath, isNavPathActive,
    │                                #   shared Motion easing/spring tokens
    ├── NavItem.tsx                  # Unified React + Motion top-level <a> nav item with
    │                                #   2px layoutId sliding underline & rotating chevron
    ├── DesktopMegaMenu.tsx          # Seamless full-width growing mega panel + dimmed backdrop
    ├── DesktopNav.tsx               # PC centered nav bar, hover-intent timer, keyboard/ESC support
    ├── MobileNav.tsx                # Mobile hamburger + Base UI Dialog + Motion drawer
    │                                #   + Level-1 <-> Level-2 Drill-down stack
    └── LanguageSwitcher.tsx         # Reusable borderless ZH / EN dropdown (Desktop & Mobile)
```

### Dependency Change
- Add `motion` to `package.json` via `pnpm add motion` (import strictly from `"motion/react"`).
- Remove unused `@/components/ui/navigation-menu` imports from `Header.tsx`.

---

## 3. Detailed Component Specifications

### 3.1 Shared Utilities & Motion Tokens (`src/components/layout/header/nav-utils.ts`)
- `normalizeRoutePath(path: string): string` — strips leading `/zh` or `/en` prefix and trailing slash.
- `isNavPathActive(currentPath: string, targetPath: string): boolean` — matches exact path or nested sub-route (`normalizedCurrent === target || normalizedCurrent.startsWith(`${target}/`)`).
- Standard Motion presets:
  - `NAV_EASE`: `[0.22, 1, 0.36, 1]` (crisp deceleration curve for editorial UI).
  - `UNDERLINE_SPRING`: `{ type: "spring", stiffness: 520, damping: 38, mass: 0.75 }` (snappy magnetic glide with zero overshoot wobble).
  - `DRAWER_SPRING`: `{ type: "spring", stiffness: 380, damping: 36, mass: 0.85 }` (responsive tactile mobile drawer slide).

### 3.2 Unified Top-Level `<NavItem />` (`src/components/layout/header/NavItem.tsx`)
- **Single Component for Both Types**: Handles both `type: "single_link"` and `type: "dropdown"` seamlessly.
- **Direct Clickable Navigation**:
  - Always renders a real `<a href={href}>` where `href` resolves to `item.url` (for `single_link`) or `item.base_path` (for `dropdown`), localized via `formatLocalizedUrl(lang, ...)`.
  - Clicking `Products` navigates immediately to `/products` (or `/en/products`); clicking `Machinery` navigates to `/machines`; clicking `Insights` navigates to `/insight`.
- **Uniform `2px` Underline Animation**:
  - Receives `isHighlighted: boolean` (true when hovered, currently open in mega menu, or active route when nothing else is hovered) and `isRouteActive: boolean`.
  - When `isHighlighted` is `true`, mounts:
    ```tsx
    <motion.span
      layoutId="desktop-nav-underline"
      transition={UNDERLINE_SPRING}
      className={cn(
        "pointer-events-none absolute inset-x-2.5 bottom-0 h-0.5 rounded-full",
        inverted ? "bg-white" : "bg-primary"
      )}
    />
    ```
  - Guarantees **exact `2px` (`h-0.5`) thickness** across hover, dropdown-open, and active states on every nav item.
- **Dropdown Visual Cue**:
  - When `hasSubMenu` is true, renders a subtle `ChevronDown` (`size-3.5`) next to the label that rotates `180deg` smoothly via `motion` / CSS transition when `isOpen` is true, and sets `aria-expanded={isOpen}` & `aria-haspopup="true"`.
- **Typography & Responsive Fit**:
  - Preserves the validated responsive scale: `h-10 px-2 text-sm xl:px-3 xl:text-[15px] 2xl:px-3.5 2xl:text-base font-semibold tracking-tight whitespace-nowrap`.

### 3.3 Desktop Navigation & Full-Width Growing Mega Panel (`DesktopNav.tsx` & `DesktopMegaMenu.tsx`)
- **Hover-Intent & Zero-Flicker State Machine**:
  - Managed via `openMenuIndex: number | null` and `hoveredIndex: number | null` (lifted or synced with `Header` so `isTransparent` becomes `false` immediately when `openMenuIndex !== null`).
  - Moving pointer over a dropdown `NavItem` clears any pending close timer and immediately sets `openMenuIndex` to that item.
  - Moving pointer over a `single_link` `NavItem` (e.g., `Help`, `About Us`, `Contact Us`) smoothly closes any open mega menu while gliding the `2px` underline onto the hovered link.
  - Moving pointer off `<DesktopNav>` / `<DesktopMegaMenu>` starts a short `140ms` grace timer before closing, allowing comfortable diagonal cursor travel into the mega panel without accidental collapse.
  - Pressing `Escape` or clicking the backdrop scrim closes the panel immediately.
  - Keyboard focus (`onFocus`) on a dropdown `NavItem` opens its mega panel so keyboard users can Tab into sub-menu links seamlessly.
- **Seamless Growth Animation (`DesktopMegaMenu.tsx`)**:
  - Positioned flush at the bottom of `<header>`: `absolute inset-x-0 top-full z-40 w-full overflow-hidden border-b border-border bg-background/98 shadow-xl backdrop-blur-md`.
  - Background scrim: `fixed inset-0 z-30 bg-black/35 backdrop-blur-[2px]` (rendered behind `<header>` which is `z-40`, animated with Motion `opacity: 0 -> 1 -> 0`), clickable to dismiss.
  - Outer panel container animates smoothly via `<AnimatePresence>` (`initial={{ opacity: 0, height: 0 }}`, `animate={{ opacity: 1, height: "auto" }}`, `exit={{ opacity: 0, height: 0 }}`, `transition={{ duration: 0.28, ease: NAV_EASE }}`).
  - Inner content switches between dropdown tabs using `<AnimatePresence mode="wait" initial={false}>` keyed by `activeItem.base_path` (`initial={{ opacity: 0, y: 6 }}`, `animate={{ opacity: 1, y: 0 }}`, `exit={{ opacity: 0, y: -4 }}`, `transition={{ duration: 0.16, ease: NAV_EASE }}`) so moving from `Products` → `Machinery` → `Insights` keeps the outer drawer open while gracefully crossfading content and morphing height!
- **Editorial Full-Width Mega Panel Layout**:
  - Inner centered container: `mx-auto max-w-7xl px-6 py-8 xl:px-10`.
  - **Left Overview Rail (`col-span-3`, separated by subtle vertical border)**:
    - Section heading (`item.label`), short bilingual editorial subtitle describing the section, and a prominent overview CTA link (`item.overview_label`, e.g., `浏览全系产品 →` / `All Products →`) linking to `item.base_path`.
  - **Right Content Grid (`col-span-9`)**:
    - For `Products` (split categories + projects): 2 structured columns — **Product Categories** (2-col grid + `"All Craft Categories →"` footer link) and **Client Projects** (clean vertical list + `"All Client Projects →"` footer link).
    - For `Machinery` & `Insights`: Clean 3-column link grid with subtle hover pill background, crisp `2px` underline or arrow-shift feedback, and graceful empty-state fallback when a category list is empty.

### 3.4 Mobile Drawer with Motion Takeover & Drill-Down Stack (`MobileNav.tsx`)
- **Accessibility + Motion Architecture**:
  - Uses `@base-ui/react/dialog` (`Dialog.Root`, `Dialog.Trigger`, `Dialog.Portal keepMounted`, `Dialog.Backdrop`, `Dialog.Popup`, `Dialog.Title`, `Dialog.Close`) so focus trapping, Escape key handling, `aria-modal`, and body scroll lock remain 100% accessible.
  - All visual transitions are driven exclusively by `motion/react` inside `<AnimatePresence>`:
    - Backdrop: `opacity: 0 -> 1 -> 0` (`duration: 0.22`).
    - Right Drawer: `x: "100%" -> 0 -> "100%"` (`DRAWER_SPRING`).
- **Level-1 Root View (Default on Open)**:
  - Displays ONLY the 6 clean top-level items (`产品体系`, `机器设备`, `技术专栏`, `帮助中心`, `关于我们`, `联系我们`) with crisp vertical rhythm and subtle staggered entrance.
  - `single_link` items render full-row `<a>` links with active route indicator.
  - `dropdown` items render full-row `<button>` triggers displaying the item title + right `<ChevronRight />` cue.
- **Level-2 Drill-Down View (On Tap)**:
  - Smooth horizontal push transition (`<AnimatePresence mode="wait" initial={false}>`): Level-1 exits left (`x: -20, opacity: 0`), Level-2 enters from right (`x: 24 -> 0, opacity: 1`).
  - Top Drill-Down Bar: `<button>` with `<ChevronLeft />` (`返回主菜单` / `Back`) + current section label.
  - Direct Overview Banner: Highlighted full-width `<a href={formatLocalizedUrl(lang, activeDropdown.base_path)}>` (`浏览全系产品 →` / `All Products →`) so mobile users can also navigate directly to the top-level overview page.
  - Structured sub-menu lists (Categories + Client Projects for `Products`; vertical category list for `Machinery` / `Insights`).
  - Resets back to Level-1 (`activeDropdown = null`) automatically whenever the drawer closes.
- **Persistent Drawer Footer**:
  - Theme toggle row (`<ThemeToggle lang={lang} showLabel />`), full-width primary CTA button (`申请免费打样` / `Request a Sample`), and clickable support hotline.

### 3.5 Thin Orchestrator Shell (`Header.tsx`) & `LanguageSwitcher.tsx`
- `Header.tsx` (~110–140 lines):
  - Wraps content in `<MotionConfig reducedMotion="user">`.
  - Owns `isScrolled`, `isHeaderHovered`, `openMenuIndex`, and `hoveredIndex`, plus the hover-intent close timer shared between `<DesktopNav>` and `<DesktopMegaMenu>`.
  - Computes `isTransparent = transparentHeader && !isScrolled && !isHeaderHovered && openMenuIndex === null`.
  - Renders `<header>` (with `<DesktopMegaMenu />` anchored directly at `top-full`) + the dimmed full-page backdrop scrim (`z-30`) right outside `<header>` (which is `z-40`).
  - Preserves exact validated layout geometry:
    - Desktop: `lg:h-20`, `lg:flex lg:justify-between lg:px-5`, `xl:grid xl:grid-cols-[1fr_auto_1fr] xl:px-8 2xl:px-12`.
    - Mobile: `h-16` (`64px`, zero conflict with `sticky top-16` filter/help toolbars).
    - Desktop right-side order: `[Search Icon]` → `[ThemeToggle]` → `[LanguageSwitcher (ZH/EN)]` → `[CTA Button]`.

---

## 4. Acceptance Criteria & Quality Gates

1. **Dependency & Build Gates**:
   - `motion` installed in `package.json`.
   - `pnpm run typecheck` passes with **0 errors, 0 warnings, 0 hints**.
   - `pnpm run build` completes cleanly with all 28+ static routes and Pagefind index synced.
2. **Modular Code Quality**:
   - `Header.tsx` is a concise orchestrator shell (< 160 lines); desktop and mobile nav live in dedicated components under `src/components/layout/header/`.
   - Zero `@/components/ui/navigation-menu` imports remain in `Header.tsx`.
3. **Desktop Verification (`1440×900` & `1024×768`, ZH & EN)**:
   - Hovering `Products` / `Machinery` / `Insights` turns the transparent homepage Header solid and grows a 100%-width mega panel seamlessly from beneath the Header with dimmed backdrop.
   - Moving directly between `Products` → `Machinery` → `Insights` keeps the mega panel open and smoothly morphs height/content without flicker.
   - Clicking `Products` (or `Machinery` / `Insights`) directly navigates to `/products` (or `/machines` / `/insight`).
   - Hovering across all 6 `NavItem`s glides a uniform **`2px`** underline smoothly between items and returns cleanly to the active route on mouse leave.
   - Zero overlap/clipping at `1024px` English and exact horizontal centering at `1440px` Chinese.
4. **Mobile Verification (`390×844`)**:
   - Tapping the hamburger button smoothly animates backdrop + right drawer via Motion (ESC and backdrop click close cleanly).
   - Drawer initially shows **only the 6 Level-1 items** (no expanded sub-menus).
   - Tapping `产品体系` smoothly pushes in the Level-2 panel with `← 返回` and `"浏览全系产品 →"`; tapping `← 返回` slides smoothly back to Level-1.
   - Header stays `64px` (`h-16`) with zero overlap on `/products` sticky filter bar.
