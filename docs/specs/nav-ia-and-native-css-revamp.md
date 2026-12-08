# Spec: Navigation Information Architecture Revamp & Pure-CSS Native NavigationMenu Migration

> **Status**: Approved — Ready for Implementation
> **Target Branch**: `ui/frontend-revamp` (branched from `dev`)
> **Scope**: Dependency Cleanup (Remove `motion`), B2B Printing IA Overhaul, Pure-CSS GPU Animations, Modular `Header` / `DesktopNav` / `MobileNav`

---

## 1. Objective & Rationale

### Performance Pivot (Remove `motion`)
- Running JS-driven `motion` animations (`height: "auto"` layout measurements + spring timers + AnimatePresence wrappers) introduced perceptible frame drops in the Header navigation.
- **Solution**: Uninstall `motion` completely (`pnpm remove motion`) and rely strictly on **native browser GPU-composited CSS transitions** (`transform`, `opacity`, `grid-template-rows`) paired with Shadcn / `@base-ui/react/navigation-menu` (Desktop) and `@base-ui/react/dialog` (Mobile).
- Retain the clean modular component architecture (`Header.tsx` thin shell + `header/DesktopNav.tsx` + `header/MobileNav.tsx` + `header/LanguageSwitcher.tsx`).

### Information Architecture (IA) Overhaul
Eliminate duplication between `Services` and `Products`, retire `Insights` into `Help`, promote factory-trust assets under `Company`, and keep legal links (`Privacy Policy`, `Terms of Service`) exclusively in the Footer.

---

## 2. Target Navigation & SEO URL Taxonomy (5 Top-Level Items)

### 2.1 Header Navigation (`getDynamicNavigation`)

| # | Top-Level Label (ZH / EN) | Type | Base / Target Path | Dropdown Structure & Ideal SEO URLs |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **服务能力** / **Services** | Dropdown (`w-[520px]`) | `/services` | **6 Core Factory Capabilities & Scenarios** (Zero binding duplication):<br>• 大批量教材印制 / High-Volume Textbooks (`/services/textbook-printing`)<br>• 高时效期刊印刷 / Fast-Turnaround Periodicals (`/services/periodical-printing`)<br>• 出版物印刷 / Commercial Publishing (`/services/publication-printing`)<br>• 小批量定制服务 / Short-Run Custom Printing (`/services/short-run-custom`)<br>• 专业色彩管理 / ISO Color Management (`/services/color-management`)<br>• 多样封面工艺 / Cover Finishing & Craft (`/services/cover-finishing`) |
| 2 | **产品中心** / **Products** | Split 2-Col Dropdown (`w-[780px]`) | `/products` | **Left Column — 按装订方式 / By Binding (7 items)** → footer `/products/category`:<br>• 锁线胶装 / Smyth Sewn (`/products/category/smyth-sewn`)<br>• 无线胶装 / Perfect Bound (`/products/category/perfect-bound`)<br>• 精装书 / Hardcover (`/products/category/hardcover-book`)<br>• 骑马钉 / Saddle Stitch (`/products/category/saddle-stitch`)<br>• YO 线圈 / Wire-O (`/products/category/wire-o-binding`)<br>• 蛇仔线圈 / Spiral Coil (`/products/category/spiral-binding`)<br>• 车线装 / Singer Sewn (`/products/category/singer-sewn`)<br><br>**Right Column — 按书刊品类 / By Application (10 curated B2B items)** → footer `/products`:<br>• 儿童书 / Children's Book (`/products/application/childrens-book`)<br>• 圣经 / 典藏版 / Bible & Special Edition (`/products/application/bible-special-edition`)<br>• 艺术与摄影画册 / Art & Photo Book (`/products/application/art-photo-book`)<br>• 菜谱书 / Cookbook (`/products/application/cookbook`)<br>• 漫画书 / Comic Book (`/products/application/comic-book`)<br>• 杂志与画册 / Magazine & Catalog (`/products/application/magazine`)<br>• 笔记本 / Notebook (`/products/application/notebook`)<br>• 台历与挂历 / Calendar (`/products/application/calendar`)<br>• 宣传单与菜单 / Flyer & Menu (`/products/application/flyer-and-menu`)<br>• 布面 / 皮面精装 / Linen & Leather Book (`/products/application/linen-leather-book`) |
| 3 | **帮助中心** / **Help** | Dropdown (`w-[460px]`) | `/help` | **Absorbs Legacy Insights** (Buyer Education & Support):<br>• 工艺与装订区别 / Craft & Binding Guide (`/help/craft-differences`)<br>• 包装方式与标准 / Packaging Standards (`/help/packaging-methods`)<br>• 交货与国际物流 / Shipping & Delivery (`/help/delivery-methods`)<br>• 印前文件规范 / Prepress & File Setup (`/help/prepress-guidelines`)<br>• 常见问题解答 / Printing FAQ (`/help/faq`) |
| 4 | **走进诚铭** / **Company** | Dropdown (`w-[380px]`) | `/about-us` | **Factory Trust & Credentials** (Privacy & Terms stay in Footer only):<br>• 关于我们 / About Us (`/about-us`)<br>• 车间机器列表 / Machinery & Equipment (`/machines`)<br>• 车间 VR 实景 / Factory VR Tour (`/factory-vr`) |
| 5 | **联系我们** / **Contact Us** | Direct 1-Level Link | `/contact` | Direct navigation to `/contact` |

### 2.2 Footer Synchronization (`getDynamicFooterData` & `Footer.tsx`)
- Remove the legacy `技术专栏 / Insights` column from the Footer navigation (underlying `/insight` page files remain untouched/dormant).
- Upgrade Footer middle grid from 5 columns to **4 balanced columns** (`lg:grid-cols-4`):
  1. `产品中心 / Products` (By Binding + Popular Applications)
  2. `服务能力 / Services` (6 Core Capabilities)
  3. `走进诚铭 / Company` (About Us, Machinery, Factory VR, Get a Quote)
  4. `帮助支持 / Help & Support` (Craft Differences, Packaging, Delivery, Prepress, FAQ, Help Center)
- Keep `Privacy Policy` (`/privacy`) and `Terms of Service` (`/terms`) exclusively in the Footer legal bar.

---

## 3. Pure-CSS GPU Animation & Component Design

### 3.1 Dependency & Dead-Code Cleanup
- Run `pnpm remove motion`.
- Delete `src/components/layout/header/NavItem.tsx` and `src/components/layout/header/DesktopMegaMenu.tsx`.

### 3.2 Pure-CSS Left-to-Right Wipe `2px` Underline (`src/styles/global.css`)
- Utility `.nav-underline-wipe`:
  - `::after` pseudo-element: `height: 2px`, `border-radius: 9999px`, `background-color: var(--primary)` (or `currentColor` / white in transparent mode via modifier).
  - Rest state: `transform: scaleX(0); transform-origin: right center;`
  - Active / Hover / Focus / Open state (`:hover`, `:focus-visible`, `[data-active="true"]`, `[data-open]`, `[data-popup-open]`): `transform: scaleX(1); transform-origin: left center;`
  - Transition: `transform 0.35s cubic-bezier(0.65, 0, 0.35, 1)` — **100% GPU compositor, zero JS overhead**.

### 3.3 Desktop Navigation (`src/components/layout/header/DesktopNav.tsx` & `src/components/ui/navigation-menu.tsx`)
- Restore `@/components/ui/navigation-menu` (`NavigationMenu align="center" sideOffset={20}`).
- Tune `NavigationMenuContent` and `NavigationMenuPositioner` / `Popup` transitions in `src/components/ui/navigation-menu.tsx` to use smooth `cubic-bezier(0.65, 0, 0.35, 1)` (`duration-300`).
- Apply `.nav-underline-wipe` uniformly to BOTH `NavigationMenuTrigger` (dropdown items) and `NavigationMenuLink` (direct link `Contact Us`) so every top-level item shares the exact same `2px` left→right grow / left→right shrink animation.
- Support `item.groups` (2-column structured layout for `Products`) as well as flat `item.sub_menu` (`Services`, `Help`, `Company`).

### 3.4 Pure-CSS Full-Screen Mobile Sheet & Accordion (`src/components/layout/header/MobileNav.tsx`)
- Built directly on `@base-ui/react/dialog` (`Dialog.Root`, `Dialog.Portal`, `Dialog.Backdrop`, `Dialog.Popup`) — **zero `motion` imports**.
- **Full-Screen Sheet**: `fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-background text-foreground transition-transform duration-[380ms] ease-[cubic-bezier(0.65,0,0.35,1)] data-starting-style:translate-x-full data-ending-style:translate-x-full`.
- **Backdrop**: `fixed inset-0 z-50 bg-black/40 backdrop-blur-xs transition-opacity duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] data-starting-style:opacity-0 data-ending-style:opacity-0`.
- **Single-Open Mutex Accordion (Pure CSS Grid)**:
  - Smooth height expand via `grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]` switching between `grid-rows-[0fr] opacity-0` and `grid-rows-[1fr] opacity-100` (with inner `overflow-hidden`).
  - Rotating `ChevronDown` via pure CSS `transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]`.
  - Expanded panel displays the direct overview CTA first, followed by structured groups (By Binding + By Application for `Products`) or flat links.

---

## 4. Acceptance Criteria

1. `motion` is completely removed from `package.json` and `pnpm-lock.yaml`, with zero `motion` imports anywhere in `src/`.
2. `pnpm run typecheck` passes with **0 errors, 0 warnings, 0 hints**.
3. `pnpm run build` succeeds cleanly with all routes and Pagefind index synced.
4. **Desktop (`1440×900` & `1024×768`, ZH & EN)**:
   - Top bar displays the exact 5 centered items (`Services ▼`, `Products ▼`, `Help ▼`, `Company ▼`, `Contact Us`).
   - Hovering `Products` opens the 2-column Base UI `NavigationMenu` popover showing 7 Binding Methods on the left and 10 Applications on the right.
   - `Services` shows 6 capabilities (zero binding overlap); `Help` shows 5 guides (absorbing Insights); `Company` shows About Us / Machinery / Factory VR (zero Privacy/Terms).
   - Footer displays 4 balanced columns with `Insights` removed and Privacy/Terms retained in the bottom legal bar.
   - All 5 nav items share the pure-CSS `2px` ease-in-out left→right wipe underline with silky 60fps response.
5. **Mobile (`390×844`)**:
   - Hamburger opens the pure-CSS full-screen Sheet (`100%` viewport) showing only the 5 Level-1 items initially.
   - Tapping `Products` / `Services` / `Help` / `Company` expands in-place via pure-CSS single-open accordion; closing unmounts cleanly.
