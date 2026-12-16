# Chengming Printing — Editorial Visual Media Manifest

> **Maintained by**: `media-studio` (Visual Media Studio & NanoBanana Art Director)
> **Directory**: `src/assets/media/generated/`
> **Format Note**: All 12 generated assets are verified native **JPEG (`.jpg`)** files for clean `sharp` / `astro:assets` WebP optimization. Use `@/assets/media/generated/<filename>.jpg` (or relative static imports) — **not `.png`**.
> **Cloudflare Workers Compliance**: All 12 assets are `474 KB – 733 KB` (well under the `25 MiB` static asset ceiling).

---

## 1. Generated Publication-Grade Editorial Photography (12 / 12 QC Passed)

Every file below has been individually verified via visual inspection for **zero garbled text**, **zero logos/watermarks**, **consistent Google Editorial / Hasselblad studio lighting**, and **crisp composition**.

| # | Import Path (`@/assets/media/generated/...`) | Dimensions | Aspect | Size | Lighting / Surface | Intended Placement |
| :- | :------------------------------------------- | :--------- | :----- | :--- | :----------------- | :----------------- |
| 1 | `service-textbook-offset.jpg` | `1344×756` | `16:9` | `654 KB` | Bright architectural daylight / brushed steel | Services — High-Volume Offset Textbook & Book Printing hero/card |
| 2 | `service-color-management.jpg` | `1344×756` | `16:9` | `550 KB` | Neutral D50 viewing booth / cool architectural grey | Services — G7 / ISO 12647 Color Management & Prepress calibration |
| 3 | `service-surface-finishing.jpg` | `1344×756` | `16:9` | `627 KB` | Moody dark obsidian slate / directional rim light | Services — Luxury Surface Finishing showcase (foil + blind deboss + spot UV triptych) |
| 4 | `binding-smyth-hardcover-anatomy.jpg` | `1152×864` | `4:3` | `483 KB` | Light alabaster (`#F8F9FA`) / natural diffused light | Bindings — Smyth-Sewn Hardcover Anatomy callout (stitched gutter, headband, linen board) |
| 5 | `binding-layflat-comparison.jpg` | `1344×756` | `16:9` | `494 KB` | Pale matte limestone / overhead architectural daylight | Bindings — 4-Way Lay-Flat Comparison hero (Hardcover / Smyth Paperback / Wire-O / Singer-Sewn) |
| 6 | `binding-wire-o-spiral.jpg` | `1152×864` | `4:3` | `560 KB` | Warm-grey concrete table / crisp soft shadows | Bindings — Twin-Loop Wire-O & Spiral Notebook / Lay-Flat Cookbook section |
| 7 | `binding-singer-sewn.jpg` | `1152×864` | `4:3` | `474 KB` | Soft pale uncoated paper / diffused daylight | Bindings — Exposed Cobalt-Thread Singer-Sewn Zine & Editorial Booklet macro |
| 8 | `finish-foil-deboss-macro.jpg` | `1152×864` | `4:3` | `733 KB` | Dark navy linen / raking architectural studio light | Finishing — Brushed Champagne-Gold Hot Foil & Deep Deboss macro card |
| 9 | `finish-spot-uv-macro.jpg` | `1152×864` | `4:3` | `630 KB` | Dark slate / oblique specular highlight on matte black | Finishing — Raised 3D Spot UV on Soft-Touch Matte Laminate macro card |
| 10 | `finish-gilded-edges-macro.jpg` | `1152×864` | `4:3` | `698 KB` | Dark studio charcoal / dramatic clean rim light | Finishing — Mirror Brushed Gold-Leaf Gilded Edges & Navy Silk Ribbon macro card |
| 11 | `scenario-art-book-hero.jpg` | `1344×756` | `16:9` | `619 KB` | Sunlit travertine concrete / architectural window light | Scenarios — Museum-Grade Art Monograph & Coffee-Table Book showcase hero |
| 12 | `about-factory-qc.jpg` | `1344×756` | `16:9` | `647 KB` | Bright sunlit industrial bay / neutral white + cobalt accents | About / Quality — Modern Inspection Bay & Export Palletization overview |

### Art Direction Pairing Notes
- **Light Editorial Sections (`#FFFFFF` / `#F8F9FA`)**: Pair `#1`, `#2`, `#4`, `#5`, `#6`, `#7`, `#11`, `#12` seamlessly inside light containers with `aspect-[16/9]` / `aspect-[16/10]` / `aspect-[4/3]` and `bg-muted/80` CLS placeholders.
- **Dark Craftsmanship Showcase Band (Surface Finishing)**: Pair `#3` (hero triptych) with `#8`, `#9`, `#10` (3-column macro detail grid) on a dark obsidian/charcoal surface for maximum tactile contrast.

---

## 2. Curated Existing Real Factory & Sample Photos (`src/assets/media/`)

All existing assets below were **visually inspected via `read_file`** to confirm authentic real-world manufacturing proof, crisp focus, and **zero Alibaba/1688 promotional text banners**.

### Recommended Real Photos to Reuse

| Category | Exact Verified Path (`@/assets/media/...`) | Dimensions | Aspect | Size | Visual Description & Best Pairing |
| :------- | :----------------------------------------- | :--------- | :----- | :--- | :-------------------------------- |
| **Factory Floor** | `公司图片.jpg` | `2280×1282` | `16:9` | `525 KB` | Authentic wide shot of Chengming's automated printing & bindery floor with palletized book blocks and conveyor lines. Pair with `about-factory-qc.jpg` on About / Factory Strength sections. |
| **Factory Video** | `公司介绍视频.mp4` | — | `16:9` | `17.96 MiB` | Official Chengming factory introduction video (`< 20 MiB` Workers-safe). Resolve via Vite `import.meta.glob(..., { eager: true, query: '?url', import: 'default' })`. |
| **Hardcover Proof (European Publisher)** | `hardcover-book/high-quality-hardcover-books-0.jpg` | `800×800` | `1:1` | `216 KB` | Real **Hachette Éducation** hardcover standing open showing color-coded edge thumb-index sections & orange-white woven headband. Ideal real export credential for Hardcover / Textbook scenarios. |
| **Hardcover Spine Macro** | `hardcover-book/dictionary6.jpg` | `1199×1199` | `1:1` | `1237 KB` | Ultra-crisp real macro of a thick Smyth-sewn hardcover spine block with red woven headband and stacked folded signatures. Pairs directly with `binding-smyth-hardcover-anatomy.jpg`. |
| **Hardcover Lay-Flat Spread** | `hardcover-book/blek-5.jpg` | `800×800` | `1:1` | `229 KB` | Real French grammar hardcover opened flat showing woven red-white headband and clean two-column offset typography. |
| **Children's Hardcover (Foil/Texture)** | `hardcover-book/101-books-0.jpg` | `800×800` | `1:1` | `289 KB` | Real Slovak children's hardcover (*101 príbehov*) with rich forest-green matte cover and gold-accented cover illustration. Great for Children's Book scenario cards. |
| **Children's Classic Hardcover** | `hardcover-book/board-book-0.jpg` | `800×800` | `1:1` | `216 KB` | Real pair of classic French *La méthode Boscher* (Belin Éducation) cloth-spined children's readers on clean white studio surface. |
| **Softcover Textbook (High-Res)** | `softcover-book/custom-2.jpg` | `3000×3000` | `1:1` | `2045 KB` | Ultra-high-res real French school textbook open flat showing crisp 4-color offset tables and sharp registration. Ideal real companion to `service-textbook-offset.jpg`. |
| **Softcover Workbook (High-Res)** | `softcover-book/wholesale-2.jpg` | `3000×3000` | `1:1` | `1430 KB` | Ultra-high-res real French math workbook (*Cahier multidisciplinaire*) open flat on pure white. Great for Paperback / Education Printing proof. |
| **Trade Paperback Proof** | `softcover-book/glue-binding-3.jpg` | `800×800` | `1:1` | `279 KB` | Clean studio photo of *Magic Tree House* perfect-bound children's chapter book. Authentic proof for Perfect Binding / PUR trade paperbacks. |
| **International Workbooks (High-Res)** | `saddle-stitching-book/high-0.jpg` | `3000×3000` | `1:1` | `1509 KB` | Ultra-high-res set of 4 **Macmillan / Hatier International** English workbooks & pupil's books. Strong social proof for international textbook OEM/ODM. |
| **Saddle-Stitch Interior** | `saddle-stitching-book/text-book_4.jpg` | `1128×1128` | `1:1` | `116 KB` | Clean open saddle-stitched primary school phonics workbook showing flat center spread. |
| **Children's Activity Spread** | `saddle-stitching-book/children-s-workbook-6.jpg` | `800×800` | `1:1` | `295 KB` | Clean full-color children's early-learning workbook spread on white backdrop. |
| **Cloth/Foil/Deboss Notebook** | `notebook/leather-notebook-3.jpg` | `800×800` | `1:1` | `227 KB` | Real forest-green woven cloth/linen notebook featuring silver foil stamping + deep blind-debossed wave motif. Pairs directly with `finish-foil-deboss-macro.jpg`. |
| **Corporate Stationery Editorial** | `notebook/3-3.jpg` | `800×800` | `1:1` | `251 KB` | Clean editorial desktop shot of stacked color-coded B5 corporate/office notebooks on natural oak surface. |
| **Corporate Stationery Landscape** | `notebook/3-6.jpg` | `800×560` | `10:7` | `83 KB` | Clean fanned studio shot of 4 B5 office notebooks on pure white. |

---

## 3. Excluded Legacy Files (Do NOT Use in Editorial Sections)

Visual QC flagged the following high-resolution legacy files as containing e-commerce promotional text overlays or clip-art banners — **avoid using them on brand/landing/service/binding pages**:

- `hardcover-book/full-color-dictionary-0.jpg` — Contains clip-art banner text (`"OEM&ODM OVER 20 YEARS' OF PRINTING EXPERIENCE"`).
- `hardcover-book/picture-album-0.jpg` through `picture-album-5.jpg` — Contain bottom caption overlays (`"Strength factory support customization"`).
- `notebook/note-book-1-1.jpg` — Contains 1688 Chinese e-commerce promo frame (`"超级工厂 / 源头工厂定制 / B6线圈本"`).
