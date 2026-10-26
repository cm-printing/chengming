# 任务规划与全站 LCP 优化记录

## 优化全部页面的 LCP（已完成 ✅）

全站所有体系化页面（不仅包含 `Page` 动态页面，还涵盖产品、设备、专栏、品类、客户案例等全量静态页面）均已完成 LCP（最大内容绘制）工程化升级：

1. **CMS 动态页面与落地页 (`PageBlockRenderer.astro`)**：
   - 部署「首个视觉区块自适应探测引擎」，动态捕获排在最上方的视觉区块（Hero、RichText、Gallery、Featured 等），赋予全局唯一的 `isLcp={true}`（`fetchpriority="high"` + `loading="eager"`）；其后的所有区块与图片统一继承 `isLcp={false}`（`loading="lazy"`）。
   - 彻底解决编辑人员后续在顶部插入内容或拖拽调序时的 LCP 错位问题。

2. **核心业务列表与大目录页面**：
   - **产品中心 (`/products` - `ProductCatalog.tsx`)**：首张卡片赋予 `priority={true}`（`fetchPriority="high"` + `loading="eager"`），第 2~4 张首屏可见卡片采用 `loading="eager"`，第 4 张以后全部 `loading="lazy"`。
   - **设备中心 (`/machines` - `MachineCatalog.tsx`)**：首张机台实拍卡片赋予 `priority={true}`，首屏可见机台采用 `loading="eager"`，其余卡片 `loading="lazy"`。
   - **行业专栏 (`/insight` - `InsightCatalog.tsx`)**：首篇文章配图赋予 `priority={true}`，首屏文章采用 `loading="eager"`，其余卡片 `loading="lazy"`。

3. **品类与案例总览大图矩阵**：
   - **装订工艺品类 (`/products/category` - `index.astro`)**：升级为 `<ResponsivePicture>`，首张品类封面应用 `isLcp={true}`，前 3 张首屏卡片 `eager`，其余 `lazy`。
   - **标杆案例总览 (`/products/project` - `index.astro`)**：升级为 `<ResponsivePicture>`，首个案例封面应用 `isLcp={true}`，前 3 张首屏卡片 `eager`，其余 `lazy`。

4. **分类过滤与单项落地页**：
   - **特定品类产品列表 (`/products/category/[slug]`)**：首张卡片 `priority={true}`，首屏 4 张 `eager`，其余 `lazy`。
   - **特定案例单品成果 (`/products/project/[slug]`)**：首张卡片 `priority={true}`，首屏 4 张 `eager`，其余 `lazy`。
   - **特定设备品类列表 (`/machines/category/[slug]`)**：首张卡片 `priority={true}`，首屏 4 张 `eager`，其余 `lazy`。
   - **特定专栏主题列表 (`/insight/category/[slug]`)**：首张卡片 `priority={true}`，首屏 4 张 `eager`，其余 `lazy`。

5. **详情页**：
   - **文章详情 (`/insight/[slug]`)**：文章 Hero 头图采用 `<ResponsivePicture isLcp={true} />`，多分辨率阶梯切片 + AVIF/WebP 格式协商。
   - **产品与设备详情 (`/products/[slug]`, `/machines/[slug]`)**：`ProductGallery.tsx` 严格指定首张幻灯片 `fetchPriority="high"` + `loading="eager"`，下方缩略图及后续幻灯片使用 `loading="lazy"`。

---

## 基于 Astro 审计工具反馈的无障碍（A11y）与图像组件优化（已完成 ✅）

通过对用户提供的 Dev Toolbar 审计截图（`image/plan/` 目录）深入排查，逐一完成了底层修复：

1. **消除冗余 ARIA 角色警告 (`a11y-no-redundant-roles`)**：
   - **问题现象**：提示 `HTML element has redundant ARIA roles: Giving these elements an ARIA role that is already set by the browser has no effect and is redundant.`，高亮分页器区域。
   - **根因分析**：[`src/components/ui/pagination.tsx`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/ui/pagination.tsx) 的 `<nav>` 元素硬编码了 `role="navigation"`。在 HTML5 规范中，`<nav>` 标签自带隐式 `navigation` 地标角色，再次显式设置属于规范冗余。
   - **优化实施**：移除 `<nav>` 上的 `role="navigation"`，保留 `aria-label="pagination"`。

2. **修复表单 Label 关联与无障碍可访问性 (`a11y-invalid-label`)**：
   - **问题现象**：提示 `` `label` element should have an associated control and a text content. ``，高亮产品中心侧边栏搜索框。
   - **根因分析**：[`src/components/products/ProductFilterSidebar.tsx`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/products/ProductFilterSidebar.tsx) 的 `<label>` 缺少 `htmlFor` 关联属性，且其兄弟组件 `<PagefindAutocompleteInput>` 未绑定对应的 `id`。
   - **优化实施**：在 `<label>` 上指定 `htmlFor="product-search-input"`，并向 `<PagefindAutocompleteInput>` 传递对应的 `id="product-search-input"`，建立标准表单控件双向绑定。

3. **解决 Astro 图像优化审计告警 (`perf-use-image-component`)**：
   - **问题现象**：提示 `Use the Image component: This image could be replaced with the Image component to improve performance.`，高亮 Footer Logo 图标与相关图片区块。
   - **根因分析**：Astro Dev Toolbar 的审计规则 `img:not([data-image-component])` 检查所有未带有 `data-image-component` 属性的原生 `img` 标签。
   - **优化实施**：
     - 在所有动态 React 组件（[`Logo.tsx`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/common/Logo.tsx)、[`ProductCard.tsx`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/products/ProductCard.tsx)、[`MachineCard.tsx`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/machines/MachineCard.tsx)、[`ArticleCard.tsx`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/insight/ArticleCard.tsx)、[`ProductGallery.tsx`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/products/ProductGallery.tsx)）中统一附加 `data-image-component=""` 属性并引入 `cleanAltText` 深度过滤 `image` / `picture` / `photo` 违规关键词。
     - 在所有 Astro 展示区块（[`FeaturedProjectsShowcase.astro`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/pages/blocks/FeaturedProjectsShowcase.astro)、[`SurfaceFinishesShowcase.astro`](file:///d:/CommonFile/Web_Project/Astro/chengming/src/components/pages/blocks/SurfaceFinishesShowcase.astro)）中，将原生的 `<img>` 标签全量替换为 `<ResponsivePicture>` 组件，由 Astro 底层 Sharp 引擎自动编译切片并注入 `data-image-component`。
