# Spec: Homepage Full-Screen Video Hero & Transparent Nav Revamp

> **Status**: Ready for Implementation
> **Target Branch**: `ui/frontend-revamp` (branched from `dev`)
> **Scope**: Frontend UI / Layout / Homepage Hero (Dev Phase — Hardcoded English-first, no CMS or i18n wiring required yet)

---

## 1. Objective & Non-Goals

### Goals
1. **Nav Bar Search Refactor**: Remove the search `<input>` bar from both desktop and mobile Nav bars, replacing it with a compact **Search Icon Button** that triggers the existing `GlobalSearchDialog`.
2. **Homepage Transparent-to-Solid Header**: On the homepage only, render the Nav bar as **transparent & overlaid (`fixed top-0`)** over the full-screen Hero at scroll top (`scrollY === 0`), transitioning smoothly to a **solid/frosted background** when the user scrolls down. Inner pages retain the standard sticky opaque header.
3. **Full-Screen Image + Video Hero Banner**: Replace the homepage first-screen Hero with a full-viewport (`100svh` / `h-screen`) banner featuring:
   - Immediate first-paint image (`公司图片.jpg`) for optimal LCP and zero CLS.
   - Deferred, auto-playing muted looping video (`公司介绍视频.mp4`) that fades in smoothly over the poster image once loaded.
   - Minimal bottom-left editorial typography containing **only** one Headline and one Description (English-first, hardcoded).
4. **Preserve Below-the-Fold Content**: Keep all existing homepage blocks below the first-screen Hero intact.

### Non-Goals (Out of Scope for This Phase)
- Do **not** modify Sveltia CMS (`src/cms/*`) or `src/content.config.ts` schemas.
- Do **not** wire up Chinese/English i18n translations for the new Hero copy (hardcoded English-first for rapid UI iteration; CMS & i18n integration will be done in a later phase).
- Do **not** alter inner-page layouts or header spacing on non-homepage routes.

---

## 2. Architecture & File Modification Plan

| File | Action | Purpose |
| :--- | :--- | :--- |
| `src/assets/media/hero/公司图片.jpg` | Asset (User-supplied) | First-paint LCP hero poster image |
| `src/assets/media/hero/公司介绍视频.mp4` | Asset (User-supplied) | Auto-playing muted hero background video |
| `src/layouts/main.astro` | Modify | Add `transparentHeader?: boolean` prop and forward it to `<Header />` |
| `src/components/layout/Header.tsx` | Modify | Replace search inputs with icon trigger; implement transparent-at-top → solid-on-scroll styling when `transparentHeader={true}` |
| `src/components/common/GlobalSearchDialog.tsx` | Verify / Fine-tune | Ensure `triggerVariant="icon"` supports custom `className` so icon color adapts cleanly to transparent (white) vs solid (foreground) header states |
| `src/components/pages/blocks/HeroVideoBanner.astro` | Create | New full-screen image + deferred video Hero component with bottom-left headline & description |
| `src/pages/[...lang]/index.astro` | Modify | Pass `transparentHeader={true}` to `<Layout />`, render `<HeroVideoBanner />` as the first screen, and filter out the old `hero_section` block from `PageBlockRenderer` so below-the-fold sections remain intact |

---

## 3. Detailed Requirements

### 3.1 Nav Bar — Search Icon Replacement (`Header.tsx` & `GlobalSearchDialog.tsx`)

- **Remove Input Bars**:
  - Desktop (`lg+`): Replace `<GlobalSearchDialog lang={lang} triggerVariant="header-input" />` with `<GlobalSearchDialog lang={lang} triggerVariant="icon" ... />`.
  - Mobile / Tablet (`< lg`): Remove the centered `mobile-header-input` container (`div.flex.min-w-0.flex-1...`) and place the search icon trigger (`triggerVariant="icon"`) neatly in the right-side mobile action group (next to language switcher / hamburger menu).
- **Behavior**:
  - Clicking the Search Icon opens the existing `GlobalSearchDialog` modal (Pagefind search).
  - Global keyboard shortcut (`⌘K` / `Ctrl+K`) continues to work unchanged.
  - Button must have an accessible label (`aria-label="Search"`), consistent hit target (`size="icon"` / `h-9 w-9` on desktop, `h-8 w-8` on mobile), and zero layout shift.

### 3.2 Nav Bar — Transparent at Top, Background on Scroll (`main.astro` & `Header.tsx`)

- **Activation Scope**:
  - Controlled via `transparentHeader?: boolean` prop (default `false`) on `src/layouts/main.astro` and `HeaderProps`.
  - Only `src/pages/[...lang]/index.astro` passes `transparentHeader={true}`.
  - When `transparentHeader={false}` (all inner pages): keep existing `sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md`.
- **Transparent Mode States (`transparentHeader === true`)**:
  - Positioning: `fixed top-0 inset-x-0 z-40 w-full transition-all duration-300` so the Hero banner starts at `y = 0` directly behind the header.
  - Scroll detection: Track `isScrolled = window.scrollY > 24` via a passive `scroll` event listener (`{ passive: true }`), initialized on mount (`useEffect`) so refreshing mid-page immediately applies the correct state.
  - **At Top (`!isScrolled`)**:
    - Background: `bg-transparent border-b border-transparent` (optionally a subtle top gradient `bg-gradient-to-b from-black/45 to-transparent` to guarantee contrast on bright video frames).
    - Text / Nav Links / Triggers / Icons: Crisp light foreground (`text-white/90 hover:text-white`) so all navigation items, Search icon, ThemeToggle, Language switcher, and Logo remain legible over the video banner.
    - Logo: Ensure `Logo` renders with high contrast on dark/video backgrounds when transparent (either white text or `brightness-0 invert` if monochrome logo image, without breaking normal header mode).
    - Keep dropdown menus (`NavigationMenuContent`, `DropdownMenuContent`, mobile `Sheet`) using standard opaque popover surfaces (`bg-popover text-popover-foreground`) so opened menus are always readable.
  - **Scrolled (`isScrolled`)**:
    - Background: `border-b border-border bg-background/90 backdrop-blur-md shadow-xs`.
    - Text / Icons / Logo: Smoothly revert to standard theme tokens (`text-foreground`, `text-muted-foreground`, etc.).

### 3.3 Homepage Full-Screen Image + Video Hero (`HeroVideoBanner.astro`)

#### Layout & Viewport
- Full-bleed viewport container: `relative w-full h-svh min-h-[560px] max-h-[1200px] overflow-hidden bg-neutral-950`.
- Zero CLS: Fixed viewport height with dark placeholder background (`bg-neutral-950`) before media paints.

#### Media Pipeline (Image First Paint + Deferred Muted Video)
- **Local Asset Locations**:
  - Poster Image: `src/assets/media/hero/公司图片.jpg`
  - Video File: `src/assets/media/hero/公司介绍视频.mp4`
- **Vite / Astro Resolution (Per `AGENTS.md` §3.2)**:
  - Never hardcode raw `@/assets/...` strings into native `<img>` or `<video>` `src` attributes.
  - Resolve `公司图片.jpg` via `astro:assets` (`import heroPoster from "@/assets/media/hero/公司图片.jpg"` + `<Image>` or `<Picture>` with `formats={["avif", "webp"]}`, `loading="eager"`, `fetchpriority="high"`, `decoding="sync"`, `class="absolute inset-0 size-full object-cover"`).
  - Resolve `公司介绍视频.mp4` via Vite static URL import (`import heroVideoUrl from "@/assets/media/hero/公司介绍视频.mp4?url"` or `import.meta.glob<string>("/src/assets/media/hero/*.{mp4,webm,mov}", { eager: true, query: "?url", import: "default" })`). Using Vite asset hashing guarantees Chinese filenames never cause URL encoding 404s on Cloudflare Workers.
  - **Defensive Missing-Asset Guard**: If the user has not yet dropped `公司图片.jpg` or `公司介绍视频.mp4` into `src/assets/media/hero/`, prefer `import.meta.glob` resolution with a graceful fallback (existing local image in `src/assets/media/` for poster, no broken video tag if `.mp4` is absent) so `pnpm run build` never fails before assets are added.
- **Loading & Playback Behavior**:
  - Render the `<video>` element layered above the poster image (`absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700 pointer-events-none`) with attributes: `muted loop playsinline preload="none" aria-hidden="true"`.
  - Do **not** set `src` directly on initial HTML parse (use `data-src={heroVideoUrl}`).
  - In an inline/client script running after `window` `load` (or `requestIdleCallback`):
    1. Check `window.matchMedia("(prefers-reduced-motion: reduce)").matches` — if `true`, skip video loading and keep the crisp poster image.
    2. Assign `video.src = video.dataset.src`, call `video.load()`, and on `canplay` / `playing` add `opacity-100` (removing `opacity-0`) and invoke `video.play().catch(() => {})` to handle strict browser autoplay policies silently.

#### Scrim & Bottom-Left Typography
- **Gradient Scrim**: Add a non-interactive overlay (`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30`) to ensure both the transparent top Nav and bottom-left text maintain WCAG AA contrast regardless of video brightness.
- **Content Placement**: Bottom-left corner inside the standard page container (`container mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20`), aligned to bottom (`flex h-full items-end`).
- **Strict Minimalism**: Render **ONLY** one `<h1>` headline and one `<p>` description. No badges, no CTA buttons, no guarantee checklists.
- **Hardcoded English-First Copy**:
  - **Headline (`<h1>`)**: `High-Volume Print, Perfected.`
  - **Description (`<p>`)**: `Dedicated to large-scale publishing with high-speed, efficient, and economical offset production.`
- **Typography Scale**:
  - `<h1>`: `font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08] max-w-3xl`
  - `<p>`: `mt-4 text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed max-w-2xl`

### 3.4 Homepage Wiring (`src/pages/[...lang]/index.astro`)

- Pass `transparentHeader={true}` to `<Layout />`.
- Render `<HeroVideoBanner />` directly as the first child of `<Layout />`.
- For existing CMS blocks (`pageData.blocks`), filter out the legacy leading `hero_section` block (`blocks.filter((b) => b.type !== "hero_section")`) before passing to `<PageBlockRenderer />`, so all below-the-fold sections (products, machines, process, certifications, articles, CTA, etc.) continue rendering normally beneath the new full-screen Hero.

---

## 4. Acceptance Criteria & Verification Gates

Before merging `ui/frontend-revamp` into `dev`, the implementing AI / developer must verify:

1. **Typecheck & Build**:
   - `pnpm run typecheck` passes with **0 errors, 0 warnings**.
   - `pnpm run build` succeeds cleanly with all routes and Pagefind indexes generated.
2. **Nav Bar Checks**:
   - No `<input>` search box exists in desktop or mobile Nav bars; only a Search Icon button is shown and opens `GlobalSearchDialog`.
   - On `/` and `/en/`, Header is transparent with crisp light text/icons at `scrollY = 0` and transitions smoothly to solid frosted background on scroll.
   - On inner pages (e.g. `/products`, `/contact`), Header remains standard sticky opaque with no content overlap.
3. **Hero Banner Checks**:
   - Banner fills 100% of the initial viewport (`100svh`).
   - Poster image (`公司图片.jpg`) renders immediately on first paint (`fetchpriority="high"`).
   - Video (`公司介绍视频.mp4`) starts loading after page load, fades in smoothly, loops silently without controls, and respects `prefers-reduced-motion: reduce`.
   - Only the single headline (`High-Volume Print, Perfected.`) and description appear in the bottom-left corner with clear readability across desktop and mobile viewports.
   - Below-the-fold homepage sections render normally beneath the Hero.
