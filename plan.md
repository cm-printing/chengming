# 任务规划与全站 LCP 优化记录

## 修复轮播图的缩略图不可滚动的问题（已完成 ✅）

- 当图片过多的时候（如产品详情、机器详情包含 8~15 张大图），缩略图导航栏已实现多维平滑滚动与智能居中跟随：
  1. **自动居中跟随**：主图滑动或切换时，当前激活的缩略图通过 `container.scrollTo` 计算几何偏移量，平滑自动滚动居中至视口中央。
  2. **双向步进翻页按钮**：当缩略图溢出视口时，左右两侧自动浮现微交互步进切换按钮（`ChevronLeft` / `ChevronRight`），点击平滑翻页。
  3. **横向滚轮支持**：在缩略图区域滚动鼠标垂直滚轮时，自动平滑重定向为横向滚动，桌面端操作毫无阻滞感。
  4. **无障碍与视觉反馈**：激活态设置 `aria-current="true"`，保留 `ring-2 ring-primary/30` 高亮外框与 `data-image-component` 优化。

## 优化 Product 的 Project 移动端双列排版（已完成 ✅）

- 在移动端/小屏幕视口下，全站所有展示 Product Project（客户案例与定制项目）的模块均统一重构为标准两列（`grid-cols-2`）网格：
  1. **客户项目案例大列表 (`/products/project` - `index.astro`)**：小屏幕由原先的单列改为两列网格（`grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3`），卡片主体适配紧凑排版与微调字号。
  2. **首页/落地页精选项目展演区块 (`FeaturedProjectsShowcase.astro`)**：移动端小屏幕同步调整为双列（`grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3`）。
  3. **单项案例成果列表 (`/products/project/[slug].astro`)**：项目交付产品网格调整为双列（`grid-cols-2 gap-3 sm:gap-6 pt-4`）。
  4. **全站导航栏移动端抽屉 (`Header.tsx`)**：移动端 Sheet 抽屉下的 Product Project 链接列表与 Category 列表重构为规整的双列排布（`grid grid-cols-2 gap-x-2 gap-y-1`）。
  5. **装订工艺品类总览 (`/products/category/index.astro`)**：协同优化为小屏幕双列网格（`grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3`），保持视觉韵律一致。

## 修复 Astro Dev Toolbar 无障碍审计警告（已完成 ✅）

### 问题现象（根据用户截图）

- ![1792999710351](image/plan/1792999710351.png)
- ![1792999722257](image/plan/1792999722257.png)

Astro Dev Toolbar 的 a11y 审计面板在 `/machines`（机器设备中心）与 `/insight`（企业与行业专栏）页面的分类筛选栏高亮提示紫圈警告：
> **Interactive ARIA role used on non-interactive HTML element.**  
> *Interactive roles should not be used to convert a non-interactive element to an interactive element*

### 根因分析

- 组件位置：`src/components/common/CategoryFilterBar.tsx`（由 `MachineCatalog.tsx` 与 `InsightCatalog.tsx` 共享引用）。
- 根因：原组件外层容器使用了 `<nav role="tablist">`。
- W3C ARIA 规范与 Astro A11y 规则（`a11y-no-noninteractive-element-to-interactive-role`）：
  - `<nav>` 是 HTML5 的 Landmark 地标语义元素，具有隐式角色 `role="navigation"`。
  - 规范严格禁止将交互式部件角色（如 `role="tablist"`、`role="button"` 等）直接施加在具有内建语义的地标或非交互元素（如 `<nav>`、`<header>`、`<section>`）上，以避免屏幕阅读器在地标导航和部件导航之间产生语义冲突。
  - ARIA `tablist` 的规范容器应使用无隐式语义冲突的通用容器元素（如 `<div>`）。

### 解决方案与优化落地

1. 将 `src/components/common/CategoryFilterBar.tsx` 的外层容器标签由 `<nav role="tablist">` 重构为 `<div role="tablist">`。
2. 保持子级 `<button role="tab">` 的键盘导航支持、ARIA 状态（`aria-selected`、`aria-controls`）以及视觉样式完全一致。
3. 彻底清除 Astro Dev Toolbar 提示的 purple audit warning，达到 W3C ARIA 与 WCAG 2.1 AA 级无障碍标准。

