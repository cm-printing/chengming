# Product 模块及前端工程通用开发技术规范

本规范提炼自官网 Product 模块（包括 `ProductCatalog` 列表与筛选页、`[slug]` 产品详情落地页及媒体扩展）全流程开发与优化实践。适用于本项目中后续所有页面（如 Machine 设备模块、Insight 专栏模块、Case 案例模块等）的开发、重构与日常维护。

---

## 一、Astro Content Collections 防御性 Schema 规范

在 Astro 5 的 Content Collections 与 Zod 校验机制下，静态内容（Markdown Frontmatter、YAML、JSON）由 CMS 或编辑人员录入时，未填字段可能会表现为 `undefined`、`null` 或空对象。

### 1. 核心准则
- **所有可选或可能为空的复杂对象/字段，必须使用 `.optional().nullable()` 链式修饰**，严禁仅写 `.optional()`。
- 单独使用 `.optional()` 仅在字段完全未在 Frontmatter 中声明时生效；若 Sveltia CMS 或人工输入输出了 `field: null`，单独的 `.optional()` 会直接抛出 `InvalidContentEntryDataError` 阻断全站构建。

### 2. 代码范式 (`src/content.config.ts`)
```typescript
// ✅ 正确范式：能够安全兼容省略字段、值为 null、或合法对象数据
video: z.object({
  src: z.string(),
  poster: z.string().optional().nullable(),
  title: z.string().optional().nullable(),
}).optional().nullable(),

// ❌ 错误反例：当 frontmatter 中出现 video: null 时构建崩溃
video: z.object({
  src: z.string(),
}).optional(),
```

### 3. 数据使用与关联查询防御降级
在读取多语言或关联集合实体（如分类 `category`、项目案例 `project`）时，严禁使用非空断言 `!`，必须提供降级备选（Fallback）：
```typescript
const category = categoryEntry 
  ? (categoryEntry.data.title[lang] || categoryEntry.data.title.zh) 
  : (lang === 'zh' ? '通用产品' : 'General Product');
```

---

## 二、SSG 本地多媒体资产解析标准 (Vite Asset Globbing)

在 Astro SSG（静态站点生成）模式下，Markdown Frontmatter 中的本地资产路径别名（如 `@/assets/media/...`）只是纯文本，无法直接作为原生 HTML 标签（如 `<video>`、原生 `<img>`）的 `src` 属性在浏览器中解析。

### 1. 核心准则
- 严禁在页面模板的原生标签中直接写入 `@/assets/...` 原始字符串。
- 必须通过 Vite 的 `import.meta.glob` 显式引入并解析为带哈希（Hash）的发布版本静态资源 URL。

### 2. 统一资产解析范式 (`src/pages/[lang]/products/[slug].astro`)
```typescript
// 1. 预加载指定媒体类型
const localVideos = import.meta.glob<string>(
  '/src/assets/**/*.{mp4,webm,ogg,mov}',
  { eager: true, query: '?url', import: 'default' }
);

// 2. 将 @/assets/ 别名转换为绝对源码路径匹配
let resolvedVideoSrc = product.video?.src || '';
if (resolvedVideoSrc.startsWith('@/assets/')) {
  const normalizedKey = resolvedVideoSrc.replace(/^@\/assets\//, '/src/assets/');
  resolvedVideoSrc = localVideos[normalizedKey] || resolvedVideoSrc;
}
```

### 3. 媒体性能与防 CLS（累计布局偏移）规范
- 视频/大图容器必须显式声明固定高宽比（如 `aspect-video`、`aspect-[4/3]`），并附带占位背景色（`bg-muted/80`），防止资源未加载完成时页面高度塌陷。
- 原生视频必须设置 `preload="metadata"` 与 `poster` 封面图属性，并提供显式物理尺寸属性（如 `width="896" height="504"`）。

---

## 三、Shadcn UI 视觉层级与防抖跳交互规范 (Anti-CLS & Stability)

### 1. 徽标（Badge）视觉语义与优先级
- **一级分类/主属性（Primary Taxonomy）**：
  - 代表实体归属核心，必须使用主题高光实心样式。
  - 类名标准：`class="bg-primary text-primary-foreground font-semibold rounded-full shadow-xs"`
- **次级状态/工艺标签（Secondary Status & Tags）**：
  - 代表辅助参数、生产状态或打样周期，严禁视觉权重超过一级分类。
  - 类名标准：`class="bg-secondary text-secondary-foreground border border-border/70 rounded-full"`

### 2. 绝对定位悬浮按钮防抖跳（Anti-Shift）
- **问题根源**：Shadcn UI 的 Button 默认注入了 `active:not-aria-[haspopup]:translate-y-px`。若将绝对垂直居中类 `top-1/2 -translate-y-1/2` 直接作用在 Button 上，用户点击时 `translate-y` 会覆盖居中计算，导致按钮产生 1px 的明显跳动。
- **解耦结构规范**：
  ```astro
  <!-- 外层 div：专职处理绝对定位、居中变换与悬浮渐变显隐 -->
  <div class="absolute top-1/2 -translate-y-1/2 left-3.5 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
    <!-- 内层 Button：仅处理点击动效，禁止使用 translateY 动效，使用 scale 缩放 -->
    <Button
      variant="outline"
      size="icon"
      class="size-10 rounded-full shadow-md bg-background/90 hover:bg-background active:scale-95 transition-transform"
      aria-label="Previous image"
    >
      <ChevronLeft className="size-5" />
    </Button>
  </div>
  ```

### 3. 高价值表单对话框（Dialog）大气感尺寸
- 针对产品询价、打样预约、参数定制等核心转化 Dialog，禁止使用窄版默认尺寸（`sm:max-w-[425px]`）。
- 统一采用大尺寸舒适容器：
  `class="sm:max-w-2xl max-h-[90vh] overflow-y-auto"`

---

## 四、详情页排版黄金阅读宽度规范 (Golden Reading Width)

### 1. 黄金容器宽度限制
- 在大屏幕（`xl` / `2xl`）上，技术规格表（Specs Table）、多媒体视频（Video Showcase）与 Markdown 工艺解析（Prose）严禁无限制使用 `w-full` 跨屏幕拉伸。
- **标准受控容器**：
  `class="max-w-4xl mx-auto w-full mb-16 flex flex-col gap-4"`

### 2. Tailwind v4 Markdown 排版规范
- **插件引入**：`src/styles/global.css` 必须包含 `@plugin "@tailwindcss/typography";`。
- **Prose 容器类名**：必须严格契合 Shadcn UI 主题变量与字体系统，杜绝脱色与对比度问题：
  ```astro
  <div class="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-heading prose-headings:text-foreground prose-strong:text-foreground prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground">
    <Content />
  </div>
  ```

---

## 五、响应式筛选器与工具栏布局架构 (Catalog Architecture)

### 1. 桌面端栅格系统（`>= lg`）
- 采用五列栅格体系：
  - 侧边筛选栏：占 1 列（`lg:col-span-1`），内部支持属性折叠分组，隐藏原生滚动条（`scrollbar-none`）。
  - 主内容展示区：占 4 列（`lg:col-span-4`），卡片网格响应式展开（默认 2 列，`lg:grid-cols-3`，`xl:grid-cols-4`）。
- 搜索与排序工具栏中的元素（输入框、排序下拉、清除筛选按钮）必须保持等高（如 `h-9`），防止操作重置时因按钮显隐造成网格整体布局抖动（Layout Shift）。

### 2. 移动端与平板端架构（`< lg`）
- **Sticky 吸顶工具栏**：搜索框与快捷排序悬浮固定在视口顶部（`sticky top-16 z-30`），保证用户长滚动时随时可重新检索。
- **Sheet 抽屉收口**：将复杂的多维度属性筛选（分类、项目、标签、工艺）收纳至 Shadcn `Sheet` 组件中，提供全屏/大面积手势操作体验。

### 3. 分页器（Pagination）呈现
- 分页容器强制水平居中（`justify-center`），展示清晰的页码数字与上/下一页按钮，移除“共找到 X 条/第 Y 页”等干扰性冗余文本。

---

## 六、质量门禁与 Git 分支生命周期规约

在项目开发过程中，任何代码变更均须恪守以下操作闭环：
1. **特性分支切出**：`git checkout -b feat/<module>-<feature-description>`
2. **规范实现与自测**：遵循上述设计与架构规范编写代码。
3. **静态质量门禁验证（强制通过方可合并）**：
   - `pnpm run typecheck` (`astro check`)：必须 **0 errors, 0 warnings**。
   - `pnpm run build`：全量静态生成测试，确保全站所有多语言路由及 SSG 页面编译成功。
4. **规范提交与非快进合并**：
   - `git commit -m "feat(<module>): <description>"`
   - `git checkout main && git merge --no-ff feat/<module>-<feature-description>`
5. **里程碑打标**：
   - 对重大功能模块或交付节点打 Tag：`git tag milestone/<milestone-name>`
6. **清理临时分支**：`git branch -d feat/<module>-<feature-description>`
