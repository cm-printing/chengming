# Spec: Header Full-Width Centered Nav, Frameless Logo & Utility Controls Revamp

> **Status**: Ready for Implementation
> **Target Branch**: `ui/frontend-revamp` (continuing on top of `docs/specs/homepage-hero-and-nav-revamp.md`, branched from `dev`)
> **Scope**: Frontend UI / Navigation Architecture / Brand Logo / Theme & Language Controls

---

## 1. Objective & Scope

### Goals
1. **Frameless, Larger Brand Logo (`Logo.tsx`)**:
   - Remove the square bordered container (`border`, `rounded-xl`, `bg-background/80`, `bg-white/10`, `p-1`, `aspect-square`, `shadow-2xs`) wrapping the transparent PNG logo (`src/assets/media/诚铭-logo.png`, native resolution `1160 × 899`, ~`1.29:1` landscape ratio).
   - Render the transparent PNG naturally at its true aspect ratio (`w-auto object-contain`) with enlarged dimensions:
     - **Header**: `h-10 sm:h-11 lg:h-12 w-auto` (40px → 44px → 48px high), preserving crisp brand text (`诚铭印刷` / `Chengming Print`) on the right with balanced typography (`text-lg lg:text-xl font-bold`).
     - **Footer**: Consistently frameless and enlarged to `h-14 w-auto` (56px high) above the full company legal name.
   - Maintain clear legibility in `inverted` (transparent homepage header) mode via subtle `drop-shadow` without washing out the golden/CMYK brand mark.
2. **Mixed 1-Level & Dropdown Navigation Architecture (`src/lib/nav-server.ts`)**:
   - Refactor top-level desktop & mobile navigation from 5 uniform dropdowns into **6 purposeful top-level items** (3 dropdown hubs + 3 direct 1-level links):
     1. `产品体系` / `Products` — **Dropdown** (Craft Categories + Client Projects split panel)
     2. `机器设备` / `Machinery` — **Dropdown** (Machine Categories)
     3. `技术专栏` / `Insights` — **Dropdown** (Article Categories)
     4. `帮助中心` / `Help` — **Direct 1-Level Link** (`/help`)
     5. `关于我们` / `About Us` — **Direct 1-Level Link** (`/about-us`)
     6. `联系我们` / `Contact Us` — **Direct 1-Level Link** (`/contact`)
   - Remove the legacy `走进诚铭` / `Company` dropdown from the Header (Privacy Policy & Terms of Service remain accessible in the Footer).
   - Keep `getDynamicFooterData(lang)` 5-column Footer structure unchanged.
3. **Full-Width, Centered & Flagship-Scale Header (`Header.tsx`)**:
   - Replace the constrained `container mx-auto` header inner wrapper with a **full-width** responsive bar (`w-full px-4 sm:px-6 lg:px-8 xl:px-12`).
   - Increase desktop Header height from `h-16` (64px) to `h-20` (80px) while keeping mobile/tablet at `h-16` (64px) so existing `< lg` sticky toolbars (`sticky top-16` in `ProductCatalog.tsx` and `HelpLayoutContainer.tsx`) suffer zero overlap or CLS.
   - Use a symmetric 3-column desktop grid (`lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4`) so the 6-item Nav bar is **strictly centered** horizontally regardless of left/right content width.
   - Elevate Nav visual prominence: larger font (`text-[15px] xl:text-base font-semibold tracking-tight`), comfortable trigger/link padding (`h-10 px-2.5 xl:px-3.5`), balanced spacing, active-route state (`aria-current="page"` + active visual highlight), and centered dropdown popovers (`align="center"`).
4. **Minimal Unified Right-Side Utility Controls (`Header.tsx` & `ThemeToggle.tsx`)**:
   - Final desktop right-side order: **`[Search Icon]` → `[Theme Toggle]` → `[Language Switcher (ZH / EN)]` → `[Primary CTA Button]`**.
   - **Unified Borderless Ghost Style**: Search icon, ThemeToggle icon, and Language Switcher (`ZH` / `EN` abbreviation) all share a clean borderless `variant="ghost"` aesthetic with **no downward chevron arrows** (`ChevronDown` removed from both desktop & mobile language switchers and from icon-only `ThemeToggle`).
   - **Language Switcher**: Displays uppercase language code only (`ZH` / `EN`, no `Globe` icon, no `ChevronDown` arrow), positioned immediately to the **right** of `ThemeToggle`, opening the full `简体中文` / `English` dropdown menu on click.
   - **Primary CTA Button**: Retained on the far right (`申请打样 / 询价` / `Get a Quote` linking to `/contact`) as the single solid high-contrast visual anchor.

### Non-Goals
- Do **not** alter `Footer.tsx` column structure or `getDynamicFooterData`.
- Do **not** alter `HeroVideoBanner.astro` or below-the-fold homepage sections.
- Do **not** modify Sveltia CMS (`src/cms/*`) or `src/content.config.ts`.

---

## 2. File Modification Plan

| File | Action | Purpose |
| :--- | :--- | :--- |
| `src/components/common/Logo.tsx` | Modify | Remove bordered square wrapper; render transparent PNG at natural aspect ratio (`h-10 sm:h-11 lg:h-12` in Header, `h-14` in Footer) with balanced brand typography and explicit `width`/`height` for zero CLS |
| `src/components/layout/ThemeToggle.tsx` | Modify | Support clean borderless `variant="ghost"` without `ChevronDown` for icon-only Header trigger; retain bordered labeled style when `showLabel={true}` in mobile Sheet drawer |
| `src/lib/nav-server.ts` | Modify | Refactor `getDynamicNavigation(lang)` to 6 top-level items (3 dropdowns: Products, Machinery, Insights; 3 single links: Help, About Us, Contact Us) and remove `Company` dropdown |
| `src/components/ui/navigation-menu.tsx` | Modify | Expose `sideOffset` prop on `NavigationMenu` and extend bottom hover-bridge pseudo-element so dropdown popovers open cleanly below the taller 80px Header with zero overlap |
| `src/components/layout/Header.tsx` | Modify | Full-width `h-16 lg:h-20` bar; 3-column symmetric grid centering `<nav>`; upgraded nav typography, active-route detection (`aria-current="page"`), centered `NavigationMenu` popover (`align="center"`, `sideOffset={22}`); reorder right utilities to `[Search] [Theme] [ZH/EN] [CTA]` with unified ghost buttons and no chevrons; sync mobile language button and Sheet drawer |

---

## 3. Detailed Specification

### 3.1 Brand Logo (`src/components/common/Logo.tsx`)
- **Frameless PNG Rendering**:
  - Remove outer `div` border/background/rounded/padding classes when `hasValidImage` is true.
  - Render `<img>` directly with:
    - `variant === "header"`: `className="h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-11 lg:h-12"` (`width={62} height={48}`).
    - `variant === "footer"`: `className="h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"` (`width={72} height={56}`).
    - When `inverted={true}`: add `drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]` for crisp edge separation over video frames.
  - Fallback (when image fails or is absent): retain clean icon fallback sized proportionally (`size-10 lg:size-11` for header, `size-14` for footer).
- **Brand Typography**:
  - `variant === "header"`: `font-heading text-lg lg:text-xl leading-none font-bold tracking-tight whitespace-nowrap`.
  - `variant === "footer"`: `font-heading text-lg leading-tight font-bold tracking-tight`.
  - Gap between logo image and text: `gap-3` (horizontal) / `gap-3.5` (vertical).

### 3.2 Navigation Tree (`src/lib/nav-server.ts`)
`getDynamicNavigation(lang)` returns:
1. `{ type: "dropdown", label: zh ? "产品体系" : "Products", base_path: "/products", overview_label: ..., sub_menu: productSubMenu }`
2. `{ type: "dropdown", label: zh ? "机器设备" : "Machinery", base_path: "/machines", overview_label: ..., sub_menu: machineSubMenu }`
3. `{ type: "dropdown", label: zh ? "技术专栏" : "Insights", base_path: "/insight", overview_label: ..., sub_menu: articleSubMenu }`
4. `{ type: "single_link", label: zh ? "帮助中心" : "Help", url: "/help" }`
5. `{ type: "single_link", label: zh ? "关于我们" : "About Us", url: "/about-us" }`
6. `{ type: "single_link", label: zh ? "联系我们" : "Contact Us", url: "/contact" }`

### 3.3 Full-Width Centered Header (`src/components/layout/Header.tsx`)
- **Outer `<header>`**:
  - Transparent mode (homepage top): `bg-gradient-to-b from-black/70 via-black/35 to-transparent text-white border-b-0`.
  - Solid/scrolled/inner-page mode: `border-b border-border bg-background/95 shadow-xs backdrop-blur-md`.
- **Inner Layout Container**:
  - `flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4 lg:px-8 xl:px-12`.
- **Column 1 (Left — `justify-self-start`)**:
  - `<Logo lang={lang} logo={logo} siteName={siteName} variant="header" inverted={isTransparent} />`.
- **Column 2 (Center — `hidden justify-self-center lg:flex`)**:
  - `<nav aria-label={lang === "zh" ? "主导航" : "Main navigation"}>`
  - `<NavigationMenu align="center" onValueChange={(value) => setIsMenuOpen(Boolean(value))}>`
  - `<NavigationMenuList className="gap-0.5 xl:gap-1.5">`
  - **Item Typography & State**:
    - Both `NavigationMenuLink` (single link) and `NavigationMenuTrigger` (dropdown) share unified sizing: `h-10 px-2.5 xl:px-3.5 text-[15px] xl:text-base font-semibold tracking-tight whitespace-nowrap`.
    - Active route matching helper (`isPathActive(currentPath, targetPath)`): strips optional `/en` prefix and trailing slash, matching exact path or sub-route (`normalizedCurrent === target || normalizedCurrent.startsWith(`${target}/`)`).
    - Active styling: sets `aria-current="page"` on active single links and renders a subtle bottom accent indicator (`after:` bar) + full foreground contrast (`text-foreground` / `text-white`).
- **Column 3 (Right — `hidden items-center gap-1.5 xl:gap-2 justify-self-end lg:flex`)**:
  1. `<GlobalSearchDialog lang={lang} triggerVariant="icon" className="size-10 ..." />` (ghost icon)
  2. `<ThemeToggle lang={lang} inverted={isTransparent} />` (ghost icon, `size-10`, no chevron)
  3. Language Switcher Dropdown:
     - `Button variant="ghost"` (`h-10 min-w-10 px-2.5 text-sm font-semibold tracking-wider uppercase`)
     - Content: `<span>{lang === "zh" ? "ZH" : "EN"}</span>` — **no `Globe` icon, no `ChevronDown` arrow**.
     - `DropdownMenuContent align="end"` with `简体中文` and `English` options + active `Check` icon.
  4. Primary CTA `<Button>`:
     - `h-10 px-4 xl:px-5 ml-1.5 text-sm font-semibold whitespace-nowrap`
     - Label: `申请打样 / 询价` (zh) / `Get a Quote` (en) → `formatLocalizedUrl(lang, "/contact")`.
- **Mobile Header (`< lg`)**:
  - Height remains `h-16` (`64px`) to preserve `sticky top-16` mobile toolbars.
  - Right action group: `[Search Icon]` `[Language Ghost Button: ZH / EN, no ChevronDown]` `[Hamburger Menu Icon]`.
  - Mobile `Sheet` Drawer: renders all 6 nav items (3 expandable/grouped sections + 3 clean top-level links) with active-state highlight and enlarged frameless Logo in Sheet header.

---

## 4. Acceptance Criteria & Quality Gates

1. `pnpm run typecheck` passes with **0 errors, 0 warnings**.
2. `pnpm run build` completes cleanly with all localized SSG routes and Pagefind index generated.
3. **Visual & Interactive Verification** across desktop (`1440px`, `1280px`, `1024px`) and mobile (`390px`) in both Chinese (`/`) and English (`/en`) plus inner pages (`/products`, `/help`, `/about-us`, `/contact`):
   - Logo PNG has zero border/box/background, preserves native aspect ratio, and looks prominent in both Header and Footer.
   - Header spans full width, stands at `80px` on desktop (`64px` on mobile), and centers the 6 Nav items symmetrically.
   - `Help`, `About Us`, and `Contact Us` are 1-level links navigating directly on click; `Products`, `Machinery`, and `Insights` open centered dropdown panels.
   - Desktop right-side order is strictly `[Search] [Theme] [ZH/EN] [CTA]`, with unified borderless ghost utility buttons and zero chevron arrows on ThemeToggle and Language Switcher.
   - Transparent-at-top → solid-on-scroll behavior on homepage works smoothly with crisp contrast; inner pages remain sticky opaque with no overlap on mobile sticky toolbars.
   - `pnpm run dev` stays running in background (`BypassSandbox: true`, `IsDaemon: true`) for immediate browser review.
