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
