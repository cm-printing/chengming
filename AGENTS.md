# Chengming Official Website - Agent Guidelines & Architecture Manual

欢迎来到**佛山市顺德区诚铭印刷有限公司（Chengming Printing）**官方网站项目代码库。本文件为所有参与本项目设计、开发、重构与维护的 AI 编程智能体（Agents）和工程师提供全局上下文、架构指南与工程规范索引。

---

## 1. 技术栈体系 (Tech Stack)

- **框架内核**：[Astro 7](https://astro.build/) (SSG 静态站点生成, Multi-Language Routing `src/pages/[...lang]/...` 根路由无重定向默认语言直出)
- **前端组件库**：[React 19](https://react.dev/) + [Shadcn UI](https://ui.shadcn.com/) (New York 风格, Tailwind CSS v4)
- **样式引擎**：[Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` + `@tailwindcss/typography`)
- **内容集合系统**：Astro Content Collections API (`astro:content` + Zod Schema 校验)
- **内容管理平台**：[Sveltia CMS](https://github.com/sveltia/sveltia-cms) (Git-based Headless CMS, 配置文件位于 `public/admin/config.yml` 与 `src/cms/`)
- **站内全文检索引擎**：[Pagefind](https://pagefind.app/) (静态全文检索与分词支持)
- **包管理器**：`pnpm`

---

## 2. 核心规约索引 (Rules Index)

所有 Agent 在进行任何前端或内容系统变更前，**必须严格遵守**已提炼持久化的规则文档：

| 规则文档               | 路径                                                                                                                                                 | 适用范围与核心要点                                                                                                                                           |
| :--------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Git 分支与规则演进** | [`.agents/rules/git-workflow.md`](file:///d:/CommonFile/Web_Project/Astro/chengming/.agents/rules/git-workflow.md)                                   | `topic → dev → main` 短分支工作流、破坏性实验隔离保护、`.agents/rules/` 模块化持续演进规范                                                                   |
| **产品与前端通用规范** | [`.agents/rules/product-development-standards.md`](file:///d:/CommonFile/Web_Project/Astro/chengming/.agents/rules/product-development-standards.md) | Astro Schema 防御性设计 (`.optional().nullable()`)、Vite 静态媒体 Globbing 解析、Shadcn 视觉层级、防抖跳与防 CLS、黄金阅读宽度、响应式筛选器、Git 里程碑流程 |
| **Shadcn UI 指南**     | [`.agents/skills/shadcn/SKILL.md`](file:///d:/CommonFile/Web_Project/Astro/chengming/.agents/skills/shadcn/SKILL.md)                                 | Shadcn 组件添加、样式微调、组合设计规范                                                                                                                      |
| **Sveltia CMS 指南**   | [`.agents/skills/sveltia-cms/SKILL.md`](file:///d:/CommonFile/Web_Project/Astro/chengming/.agents/skills/sveltia-cms/SKILL.md)                       | Sveltia CMS 集合建模、字段类型配置、多语言支持与后台故障排查                                                                                                 |

---

## 3. 开发准则与质量门禁 (Key Invariants & Quality Gates)

### 3.1 内容集合与 Schema 防御性规范

- `src/content.config.ts` 中**所有可选或复合对象字段**必须链式声明 `.optional().nullable()`，防止 CMS/YAML 输出 `null` 导致静态构建报错。
- 关联查询数据时严禁使用 `!` 非空断言，必须提供中英双语的 Fallback 降级。

### 3.2 静态资源与多媒体管线

- 本地媒体（视频、图片）在 Markdown Frontmatter 中使用 `@/assets/...` 别名时，**严禁直接赋值给原生 HTML 标签的 `src`**。
- 必须使用 `import.meta.glob<string>('/src/assets/**/*.{mp4,webm,ogg,mov}', { eager: true, query: '?url', import: 'default' })` 进行 Vite 静态资源哈希路径解析。
- 图片与图集统一结合 `sharp` 与 `astro:assets` 进行现代 WebP 格式化，视频/图集必须指定固定高宽比与 `bg-muted/80` 占位底色，避免累计布局偏移（CLS）。

### 3.3 视觉与排版系统

- **分类 vs 状态 Badge**：主分类必须为 `bg-primary text-primary-foreground` 实心样式；次级参数/状态必须为 `bg-secondary text-secondary-foreground border border-border/70`。
- **居中浮动按钮防抖跳**：将几何绝对居中（`top-1/2 -translate-y-1/2`）置于外层 wrapper，内层 Button 仅处理 `active:scale-95` 缩放，禁止叠加垂直位移动画。
- **大屏黄金阅读宽度**：规格表、视频展示区、Markdown 工艺正文统一受控于 `max-w-4xl mx-auto w-full mb-16 flex flex-col gap-4`。
- **Markdown 排版**：必须依托 `@tailwindcss/typography` 插件，使用 `prose prose-neutral dark:prose-invert max-w-none prose-headings:font-heading prose-headings:text-foreground`。

### 3.4 多语言路由体系 (`[...lang]`)

- **无前缀默认语言直出**：默认语言中文（`zh`）采用顶级无前缀规范：首页为 `/`，核心体系路由如 `/products`、`/machines`、`/insight`、`/help`；英文（`en`）统一带 `/en` 前缀（如 `/en/products`）。
- **静态路由定义**：所有多语言页面均组织在 `src/pages/[...lang]/` 目录下。页面组件中的 `getStaticPaths()` 统一返回：
  ```typescript
  export async function getStaticPaths() {
    return [{ params: { lang: undefined } }, { params: { lang: "en" } }]
  }
  const lang: Lang = (Astro.params.lang as Lang) || "zh"
  ```
- **严禁 302 重定向**：严禁在 `src/pages/index.astro` 设置对 `/zh` 的 302 重定向。根路由必须由 `[...lang]/index.astro` 真实编译直出，消除重定向造成的首屏性能损失与搜索引擎权重分散。
- **链接与切换统一解析**：全站所有导航条、卡片、面包屑及按钮，统一通过 `formatLocalizedUrl(lang, path)` 解析目标 URL，严禁在代码中直接写死拼装 `/${lang}/`。

### 3.5 站点广播与 AI 检索标准 (Sitemap / RSS / LLMS)

- **Sitemap 站点地图**：集成 `@astrojs/sitemap`，在 `astro.config.mjs` 中配置 `i18n`（`defaultLocale: 'zh'`，映射 `zh-CN` 与 `en-US`），自动输出符合 Google 多语言标准的 xhtml alternate 声明并自动过滤 `/admin` 页面。
- **RSS 订阅源**：集成 `@astrojs/rss`，在 `src/pages/rss.xml.ts`（中文主源）与 `src/pages/en/rss.xml.ts`（英文主源）动态生成全量技术专栏与企业新闻广播，并在 `main.astro` 的 `<head>` 中添加自动发现标签。
- **LLMS.txt 智能体检索标准**：遵循 [llmstxt.org](https://llmstxt.org/) 规范，通过 `src/pages/llms.txt.ts` 与 `src/pages/llms-full.txt.ts` 动态端点全量导出诚铭印刷企业概况、产品规格、机器设备产能与行业专栏，为 AI 搜索引擎与大模型爬虫提供结构化干净 Markdown 语料。
- **Robots.txt 动态网关**：通过 `src/pages/robots.txt.ts` 统一输出爬虫准入策略并声明 Sitemap 与 LLMS 发现路径。

### 3.6 Git 分支与发布生命周期

所有开发与破坏性实验均遵循 `子分支 → dev → main` 的分层隔离模型（详见 [`.agents/rules/git-workflow.md`](file:///d:/CommonFile/Web_Project/Astro/chengming/.agents/rules/git-workflow.md)）：

```bash
# 1. 从 dev 检出短生命周期子分支（按领域前缀：ui/*, cms/*, feat/*, fix/*, chore/*）
git checkout dev
git checkout -b <prefix>/<task-name>

# 2. 静态检查门禁 (必须 0 errors, 0 warnings)
pnpm run typecheck

# 3. 全量构建验证 (所有 SSG 路由生成成功，Pagefind 全文检索同步)
pnpm run build

# 4. 验收通过后合回 dev 并清理子分支（若实验失败直接 git branch -D 丢弃）
git commit -m "<type>(<scope>): <description>"
git checkout dev
git merge --no-ff <prefix>/<task-name>
git branch -d <prefix>/<task-name>

# 5. 阶段性回归通过后，由 dev 合入 main 并打里程碑标签
git checkout main
git merge --no-ff dev
git tag milestone/<milestone-name>
```

### 3.7 开发完成后的实时验收约定

- **保持开发服务运行态**：每次完成前端页面、组件或功能开发并通过 `typecheck` / `build` 后，必须确保本地开发服务器（`pnpm run dev`）在后台保持运行态（不要在验证完就停掉），方便用户直接打开浏览器验收。
- **避免重复启动**：启动前先检查是否已有运行中的开发服务任务；若已运行则直接复用。
- **Windows 浏览器可达性**：为方便用户本机浏览器访问，使用后台常驻模式（`IsDaemon: true`）并在沙盒外（`BypassSandbox: true`）启动，完成后在回复中明确给出可直接点击的预览地址（如 `http://localhost:4321/` 及本次改动涉及的页面路径）。
