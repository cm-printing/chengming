# Chengming Official Website - Agent Guidelines & Architecture Manual

欢迎来到**佛山市顺德区诚铭印刷有限公司（Chengming Printing）**官方网站项目代码库。本文件为所有参与本项目设计、开发、重构与维护的 AI 编程智能体（Agents）和工程师提供全局上下文、架构指南与工程规范索引。

---

## 1. 技术栈体系 (Tech Stack)

- **框架内核**：[Astro 5](https://astro.build/) (SSG 静态站点生成, Multi-Language Routing `src/pages/[lang]/...`)
- **前端组件库**：[React 19](https://react.dev/) + [Shadcn UI](https://ui.shadcn.com/) (New York 风格, Tailwind CSS v4)
- **样式引擎**：[Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` + `@tailwindcss/typography`)
- **内容集合系统**：Astro 5 Content Collections API (`astro:content` + Zod Schema 校验)
- **内容管理平台**：[Sveltia CMS](https://github.com/sveltia/sveltia-cms) (Git-based Headless CMS, 配置文件位于 `public/admin/config.yml` 与 `src/cms/`)
- **包管理器**：`pnpm`

---

## 2. 核心规约索引 (Rules Index)

所有 Agent 在进行任何前端或内容系统变更前，**必须严格遵守**已提炼持久化的规则文档：

| 规则文档 | 路径 | 适用范围与核心要点 |
| :--- | :--- | :--- |
| **产品与前端通用规范** | [`.agents/rules/product-development-standards.md`](file:///d:/CommonFile/Web_Project/Astro/chengming/.agents/rules/product-development-standards.md) | Astro Schema 防御性设计 (`.optional().nullable()`)、Vite 静态媒体 Globbing 解析、Shadcn 视觉层级、防抖跳与防 CLS、黄金阅读宽度、响应式筛选器、Git 里程碑流程 |
| **Shadcn UI 指南** | [`.agents/skills/shadcn/SKILL.md`](file:///d:/CommonFile/Web_Project/Astro/chengming/.agents/skills/shadcn/SKILL.md) | Shadcn 组件添加、样式微调、组合设计规范 |
| **Sveltia CMS 指南** | [`.agents/skills/sveltia-cms/SKILL.md`](file:///d:/CommonFile/Web_Project/Astro/chengming/.agents/skills/sveltia-cms/SKILL.md) | Sveltia CMS 集合建模、字段类型配置、多语言支持与后台故障排查 |

---

## 3. 开发准则与质量门禁 (Key Invariants & Quality Gates)

### 3.1 内容集合与 Schema 防御性规范
- `src/content.config.ts` 中**所有可选或复合对象字段**必须链式声明 `.optional().nullable()`，防止 CMS/YAML 输出 `null` 导致静态构建报错。
- 关联查询数据时严禁使用 `!` 非空断言，必须提供中英双语的 Fallback 降级。

### 3.2 静态资源与多媒体管线
- 本地媒体（视频、图片）在 Markdown Frontmatter 中使用 `@/assets/...` 别名时，**严禁直接赋值给原生 HTML 标签的 `src`**。
- 必须使用 `import.meta.glob<string>('/src/assets/**/*.{mp4,webm,ogg,mov}', { eager: true, query: '?url', import: 'default' })` 进行 Vite 静态资源哈希路径解析。
- 视频/图集必须指定固定高宽比与 `bg-muted/80` 占位底色，避免累计布局偏移（CLS）。

### 3.3 视觉与排版系统
- **分类 vs 状态 Badge**：主分类必须为 `bg-primary text-primary-foreground` 实心样式；次级参数/状态必须为 `bg-secondary text-secondary-foreground border border-border/70`。
- **居中浮动按钮防抖跳**：将几何绝对居中（`top-1/2 -translate-y-1/2`）置于外层 wrapper，内层 Button 仅处理 `active:scale-95` 缩放，禁止叠加垂直位移动画。
- **大屏黄金阅读宽度**：规格表、视频展示区、Markdown 工艺正文统一受控于 `max-w-4xl mx-auto w-full mb-16 flex flex-col gap-4`。
- **Markdown 排版**：必须依托 `@tailwindcss/typography` 插件，使用 `prose prose-neutral dark:prose-invert max-w-none prose-headings:font-heading prose-headings:text-foreground`。

### 3.4 Git 分支与发布生命周期
在开发任何新模块（例如 Machine、Insight）或重大功能时，遵循闭环流程：
```bash
# 1. 检出分支
git checkout -b feat/<module>-<feature>

# 2. 静态检查门禁 (必须 0 errors, 0 warnings)
pnpm run typecheck

# 3. 全量构建验证 (所有 SSG 路由生成成功)
pnpm run build

# 4. 提交并合入主干
git commit -m "feat(<module>): <description>"
git checkout main
git merge --no-ff feat/<module>-<feature>

# 5. 打里程碑标签
git tag milestone/<milestone-name>
```
