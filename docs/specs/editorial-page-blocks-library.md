# Spec: 15 Full-Width Editorial Page Blocks Library (Hero Image/Video + 13 Shadcnblocks Recreations)

> **Status**: Approved — Ready for Implementation
> **Target Branch**: `feat/editorial-page-blocks` (branched from `dev` at `b5fb863`)
> **Scope**: Reusable Full-Width Page Blocks for Core Pages (`pages`) and Common Pages (`pages_common`), Sveltia CMS Block Schemas, Homepage Video Hero Migration, and `/blocks-preview` Visual Verification Route

---

## 1. Architecture & Design Invariants

1. **Full-Width Page Block Mode**:
   - All 11 new blocks are designed as full-width edge-to-edge editorial sections (`w-full`) usable in Core Pages (`src/content/pages`) and Common Pages (`src/content/pages_common`).
   - In `src/pages/[...lang]/[slug].astro`, if `pageData.blocks` contains any full-width editorial block, automatically render `<PageBlockRenderer mode="landing" />` edge-to-edge without `max-w-4xl` clipping; if `blocks[0]` is `hero_video_banner` or `hero_image_banner`, automatically enable `transparentHeader={true}`!
   - Text-only pages (`privacy`, `terms`, legacy narrow pages) keep their `max-w-4xl` golden reading width + breadcrumb bar unchanged.
2. **Zero External Animation Bloat**:
   - Zero `motion` / `framer-motion` dependencies.
   - Pure CSS GPU animations (`transform`, `opacity`, `clip-path`, `grid-template-rows`) for static/accordions/entrance keyframes, and lightweight native React islands (`client:visible` / `client:load`) ONLY for interactive blocks (`hero_paired_wipe`, `feature_accordion_image`, `gallery_title_accordion`, `coverflow_picker_wheel`, `coverflow_concertina`).
   - All animations respect `prefers-reduced-motion: reduce`.
3. **Media Pipeline (`AGENTS.md` §3.2)**:
   - Every local image (`@/assets/media/...`) is resolved via `resolveImageMetadata` (for Astro `<Picture>`/`<Image>`) or `resolveImageSrc` (for React islands) — never expose raw `@/assets/...` strings to native HTML `src`.
   - Every local video (`@/assets/media/...`) is resolved via `resolveVideoSrc` (`import.meta.glob` `?url`) with graceful missing-asset fallback.
4. **Strip Standalone Demo Chrome**:
   - Omit `hero584`'s fake bottom copyright bar and `hero439`'s fake top mini-navbar so every block integrates cleanly with our real global `<Header>` and `<Footer>`.

---

## 2. Complete 15-Block Inventory

| # | CMS `type` | Reference / Source | Component File | Hydration | Core Visual & Interaction Spec |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `hero_image_banner` | Extracted Full-Screen Image Hero | `HeroImageBanner.astro` | Static SSG | Full-bleed `h-svh` (`min-h-[560px] max-h-[1200px]`), high-priority LCP `<Picture>`, gradient scrim, bottom-left editorial `h1` + description |
| 2 | `hero_video_banner` | Extracted Homepage Video Hero | `HeroVideoBanner.astro` | Static + inline script | Full-bleed `h-svh`, immediate `<Picture>` poster + muted looping auto-play `<video>` fade-in, gradient scrim, bottom-left editorial `h1` + description |
| 3 | `hero_staggered_cards` | Shadcnblocks `hero207` | `HeroStaggeredCards.astro` | Static SSG | Editorial badge + `h1` + subtitle + CTA above 3 overlapping `aspect-3/4` portrait cards stepped progressively upward left-to-right |
| 4 | `hero_hanging_gallery` | Shadcnblocks `hero584` | `HeroHangingGallery.astro` | Static + CSS | Full-bleed `h-svh`: top 62% 4 staggered-height top-hanging photos (`hover:h-full hover:flex-[1.7]` smooth pure-CSS expansion) + bottom oversized display wordmark + blurb + CTA (fake demo footer stripped) |
| 5 | `hero_mosaic_bento` | Shadcnblocks `hero509` | `HeroMosaicBento.astro` | Static + CSS | Full-bleed 12×6 asymmetric CSS Grid mosaic: top-left brand statement quadrant + 6 dual-image tiles running staggered pure-CSS crossfade loops |
| 6 | `feature_accordion_image` | Shadcnblocks `feature426` | `FeatureAccordionImage.tsx` | `client:visible` | 2-col split: left header + numbered `01`–`04` CSS-Grid accordion (circular `+`/`-` badge, bullet points, CTA link) synced to right tall `aspect-[4/5]` crossfading photo + caption + `01 / 04` counter |
| 7 | `gallery_title_accordion` | Shadcnblocks `gallery22` (customized) | `GalleryTitleAccordion.tsx` | `client:visible` | Left-right split: vertical sticky title spine (`writing-mode: vertical-rl` on desktop) paired with right-hand numbered index (`01`–`05`) expanding wide `aspect-[21/9]` panoramic photos via pure CSS Grid `0fr → 1fr` |
| 8 | `projects_kpi_columns` | Shadcnblocks `projects33` | `ProjectsKpiColumns.astro` | Static SSG | Outcome-first 3-column showcase (`md:divide-x`): split header + CTA button above 3 columns leading with huge `tabular-nums` KPI metric + explanation + tall `aspect-[3/4]` portrait card + client metadata |
| 9 | `coverflow_picker_wheel` | Shadcnblocks `coverflow36` | `CoverflowPickerWheel.tsx` | `client:visible` | Wide `container` 2-col split (`1.15fr_1fr`): left 3D cylindrical picker wheel (`rotateX` drum with Z-depth compensation for 1:1 unclipped front text, drag/click/keyboard + vertical fade mask) synced to right `aspect-[4/5]` crossfading photo viewer |
| 10 | `feature_matrix_bento` | Shadcnblocks `feature166` | `FeatureMatrixBento.astro` | Static SSG | Centered header above sharp-bordered 2×2 asymmetric bento matrix (`3/5` + `2/5` alternating rows) |
| 11 | `feature_two_up_dots` | Shadcnblocks `feature77` | `FeatureTwoUpDots.astro` | Static SSG | Centered heading above 2-column bordered feature grid accented with 4 solid corner anchor dots |
| 12 | `feature_icon_tabs` | Shadcnblocks `feature52` | `FeatureIconTabs.tsx` | `client:visible` | Up to 6 horizontal icon+label tab triggers switching a full-width `16:9` preview stage |
| 13 | `feature_crosshair_carousel` | Shadcnblocks `feature244` | `FeatureCrosshairCarousel.tsx` | `client:visible` | Horizontal 3-up card carousel with overhanging hairline crosshair frames, 4 corner anchor dots, and circular Prev/Next buttons |
| 14 | `feature_vertical_tabs` | Shadcnblocks `feature175` | `FeatureVerticalTabs.tsx` | `client:visible` | Split intro header above bordered 4-column shell: left vertical icon-tab rail synced to right 3-column lead copy & tall image preview |
| 15 | `feature_stats_video_split` | Shadcnblocks `feature220` | `FeatureStatsVideoSplit.astro` | Static + inline script | Dot-grid `bg-muted` backdrop split `1fr:1.45fr`: left statement + CTA + white 3-stat card; right tall rounded autoplay looping video with poster fallback |

---

## 3. CMS & Routing Integration

1. **Modular Sveltia CMS Definitions (`src/cms/editorial_blocks.ts`)**:
   - Define all 11 `VariableFieldType` schemas cleanly in `src/cms/editorial_blocks.ts` (strictly adhering to `i18n: true` for copy, `i18n: "duplicate"` for images/videos/URLs, valid `summary`/`thumbnail` fields) and append them to `dynamicBlocksTypes` in `src/cms/pages.ts`.
2. **Homepage Migration (`src/pages/[...lang]/index.astro` & `src/content/pages/{zh,en}/home.md`)**:
   - Replace hardcoded `<HeroVideoBanner />` in `index.astro` with CMS-driven `<PageBlockRenderer blocks={blocks} lang={lang} mode="landing" />` and dynamic `transparentHeader={isTopDarkFullBleed}`.
   - Update `home.md` (`zh` & `en`) to lead with the `hero_video_banner` block containing the exact video (`@/assets/media/公司介绍视频.mp4`), poster (`@/assets/media/公司图片.jpg`), and localized headline/description.
3. **Full Showcase Preview Page (`src/content/pages_common/{zh,en}/blocks-preview.md`)**:
   - Create `/blocks-preview` & `/en/blocks-preview` (`seo.no_index: true`) containing all **11** new blocks populated with authentic Chengming Printing copy & verified local `src/assets/media/` photography for complete interactive review.

---

## 4. Acceptance Criteria

1. `astro check` passes with **0 errors, 0 warnings, 0 hints**.
2. `astro build` + `pagefind` succeeds cleanly with all routes including `/blocks-preview` and `/en/blocks-preview`.
3. `/admin/index.html` loads Sveltia CMS with **zero config validation errors** and exposes all 11 new blocks inside Core Pages & Common Pages.
4. Browser verification confirms Homepage `/` renders identically from CMS `hero_video_banner`, and `/blocks-preview` renders all 11 blocks cleanly with working interactive controls (accordions, paired wipe, 3D picker wheel, 3D concertina carousel), zero broken images (`naturalWidth > 0`), and zero console errors.
