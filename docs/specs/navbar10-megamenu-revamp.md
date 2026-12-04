# Spec: Shadcnblocks Navbar10 Full-Width Secondary Mega-Menu Recreation

> **Status**: Approved — Ready for Implementation
> **Target Branch**: `ui/navbar10-megamenu` (branched from `dev`)
> **Scope**: PC Secondary / Dropdown Menus ONLY (`Header` Level-1 bar and `MobileNav` remain completely untouched)

---

## 1. Objective & Scope Guardrails

### Preserved Unchanged (Strict Non-Goals)
- **Top-Level Bar**: Preserve our current 5-item centered desktop nav (`Services`, `Products`, `Help`, `Company`, `Contact Us`), full-width `h-20` Header, frameless enlarged PNG Logo, pure-CSS `2px` `.nav-underline-wipe` left-to-right underline, transparent-to-solid homepage scroll behavior, and right-side `[Search] [Theme] [ZH/EN] [CTA]` controls.
- **Mobile Navigation (`MobileNav.tsx`)**: **Zero changes** — keep existing pure-CSS full-screen Sheet and single-open accordion intact.
- **Zero JS Animation Library**: **Do not install `motion`** — implement 100% of transitions, hover image preview crossfades, and sibling-dimming via pure CSS GPU transforms & opacity on `@base-ui/react/navigation-menu`.

### Recreated from Shadcnblocks `navbar10`
1. **Full-Viewport-Width Flush Dropdown Shell**:
   - Anchor `NavigationMenuPositioner` directly to `<header ref={headerRef}>` (`anchor={headerRef}`, `side="bottom"`, `align="start"`, `sideOffset={0}`, `collisionPadding={0}`).
   - Size `Popup` to `w-(--anchor-width)` (exact full viewport width excluding scrollbar — zero horizontal overflow on Windows), flat top edge flush under the `80px` Header (`rounded-none border-x-0 border-t-0 border-b`), rich multi-stop ambient shadow matching `navbar10`, inner centered `max-w-7xl mx-auto px-8 pt-6 pb-10`.
2. **Editorial Typographic Polish & Pure-CSS Micro-Interactions**:
   - **Zero Decorative Icons in Secondary Panels**: Remove all icon tiles and link icons inside the 4 PC dropdown panels (retaining top-level functional Search, Theme, and dropdown chevron icons) for a pure editorial print-house aesthetic.
   - **Stately Typography**: Group headings use `font-heading text-sm font-bold tracking-wide text-foreground border-b border-border/60 pb-2.5`; primary link titles scale to `text-base ~ 17px font-semibold`; Company banner titles scale to `text-xl ~ 2xl font-bold`.
   - **Strict Top & Bottom Alignment (`items-stretch`)**: In `Services`, `Products`, and `Help`, outer grids use `items-stretch` so right-hand preview/showcase image containers match the exact top and bottom edge (`0px` delta) of the left menu columns.
   - **Sibling-Dimming Hover**: Hovering any link inside a list group smoothly dims sibling links (`opacity-45`, `transition-opacity duration-300`) while keeping the hovered link at full `opacity-100`.
   - **Offset Framed Hover Image Preview**: Muted rounded preview stage (`h-full rounded-lg bg-muted overflow-hidden`) with an offset inner image frame that crossfades + subtly translates vertically (`duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]`) to showcase the hovered item's real local photography.

---

## 2. Per-Dropdown Layout Mapping (4 Menus -> 3 Signature `navbar10` Templates)

### 2.1 `Services` / `服务能力` — Editorial Layout A (`preview-grid`)
- **Structure**: `grid-cols-12 items-stretch gap-10` (Left 7 cols / Right 5 cols).
- **Left Column (`flex flex-col justify-between`)**: `2×3` typographic grid of the 6 core capabilities (`font-heading text-[17px] font-semibold` + 2-line description + sibling-dimming) plus bottom `"了解全部印刷服务 →"` CTA bar.
- **Right Column**: `h-full` offset framed hover-activated image preview card (`rounded-lg bg-muted`) aligned strictly flush top-to-bottom with the left column.

### 2.2 `Products` / `产品中心` — 12-Col Full-Width Hybrid (`products-preview`)
- **Structure**: `grid-cols-12 items-stretch gap-7`:
  - **Left (3 cols — 按装订方式 / By Binding, 7 items)**: Stately heading (`text-sm font-bold border-b`) + vertical list of 7 bindings (`text-[15px] font-semibold`, no icons) + `"查看全部装订工艺 →"` footer link.
  - **Middle (5 cols — 按书刊品类 / By Application, 10 items)**: Stately heading + 2-column grid of 10 B2B book formats (`text-[15px] font-semibold`, no icons) + `"浏览全系产品目录 →"` footer link.
  - **Right (4 cols — Hover-Switching Offset Preview Card)**: `h-full` offset framed preview stage aligned strictly top-to-bottom with Left & Middle columns, switching smoothly on hover.

### 2.3 `Help` / `帮助中心` — Editorial Layout C (`showcase-split`)
- **Structure**: `grid-cols-12 items-stretch gap-10` (Left 7 cols / Right 5 cols).
- **Left Column**: 2 vertical labeled groups (`工艺与印前` / `包装与交付`) with stately headings and icon-free title + description items + sibling-dimming.
- **Right Column**: `h-full` clickable Showcase Card aligned flush top-to-bottom with the left columns.

### 2.4 `Company` / `走进诚铭` — Editorial Layout B (`featured-banners`)
- **Structure**: Vertical stack:
  - **Top Row (`grid-cols-2 gap-6 pb-7`)**: 2 full-bleed `aspect-[16/7]` wide photographic banner cards (`rounded-xl overflow-hidden relative flex items-end p-7`, no icons) with bottom-left bold typography (`text-xl xl:text-2xl font-bold text-white`) over a refined bottom gradient scrim (`from-black/80 via-black/30 to-transparent`) so the upper photography stays unobstructed:
    1. **关于诚铭印刷 / About Us** (`/about-us`)
    2. **车间 VR 实景漫游 / Factory VR Tour** (`/factory-vr`)
  - **Divider**: Full-width `h-px bg-border`.
  - **Bottom Row (`grid-cols-4 gap-6 pt-7`)**: 4 equal-width icon-free typographic columns with sibling-dimming (removing the redundant `Products` link and adding `Company News`):
    1. **车间机器列表 / Machinery & Equipment** (`/machines`)
    2. **公司新闻 / Company News** (`/news`)
    3. **ISO 色彩与品质认证 / ISO Color & Quality** (`/services/color-management`)
    4. **申请免费打样 / 验厂 / Sample & Factory Audit** (`/contact`)

---

## 3. File Modification Plan

| File | Action | Purpose |
| :--- | :--- | :--- |
| `src/lib/nav.ts` | Modify | Extend `SubMenuItem` / `MenuItem` types with optional `icon`, `description`, `image`, `layout`, `featured_cards`, `showcase_card` |
| `src/lib/nav-server.ts` | Modify | Populate bilingual descriptions, icon keys, and Vite-resolved local photography (`resolveImageSrc`) for all 4 dropdown layouts; keep Footer & Mobile compatibility intact |
| `src/components/ui/navigation-menu.tsx` | Modify | Support optional `anchor` & `fullWidth` props on `NavigationMenu` / `NavigationMenuPositioner` for flush `w-(--anchor-width)` edge-to-edge panels |
| `src/components/layout/Header.tsx` | Modify | Attach `headerRef` to `<header>` and pass `anchorRef={headerRef}` to `<DesktopNav />` (Level-1 bar unchanged) |
| `src/components/layout/header/DesktopNav.tsx` | Modify | Upgrade to full-width `navbar10` shell & delegate each dropdown body to dedicated `DesktopDropdownPanels.tsx` |
| `src/components/layout/header/DesktopDropdownPanels.tsx` | Create | Clean modular renderers for all 4 `navbar10` secondary panel layouts (icon tiles, sibling-dimming, offset hover preview cards, photo banner cards, showcase card) |
| `src/components/layout/header/MobileNav.tsx` | **Untouched** | Zero changes per user requirement |

---

## 4. Acceptance Criteria

1. New branch `ui/navbar10-megamenu` cleanly branched from `dev`.
2. `pnpm run typecheck` passes with **0 errors, 0 warnings, 0 hints**; `pnpm run build` passes cleanly.
3. **Desktop (`1440×900` & `1280×800`, ZH & EN)**:
   - Level-1 Header bar is pixel-identical to `dev` (frameless Logo, 5 centered items, 2px left-to-right wipe underline, right controls).
   - Opening each of the 4 dropdowns renders a **full-viewport-width** (`width === headerWidth`, `x === 0`, `y === 80`) flush panel with zero top gap, flat top border, and multi-stop ambient shadow.
   - `Services`: 2×3 icon-tile grid + right offset preview card switching smoothly on hover + sibling dimming.
   - `Products`: 12-col 3-zone layout (7 bindings + 10 applications + right real-time hover preview image) with zero clipping and all images loaded (`naturalWidth > 0`).
   - `Help`: 2 labeled icon-tile groups + right centered showcase card.
   - `Company`: Top 2 full-bleed photo banner cards + horizontal separator + bottom 4-col horizontal strip.
4. **Mobile (`390×844`)**: `MobileNav.tsx` completely unchanged and works identically.
