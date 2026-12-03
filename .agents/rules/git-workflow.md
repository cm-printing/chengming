# Git 分支策略与 Agent 规则演进规范

本规范定义了诚铭印刷官网项目在重构与持续迭代期间的 Git 分支模型、破坏性实验保护机制，以及 `.agents/rules/` 与 `AGENTS.md` 的持续升级流程。

---

## 1. 分支层级模型 (`topic → dev → main`)

| 分支类型 | 命名规范 | 职责与铁律 |
| :--- | :--- | :--- |
| **生产发布主干** | `main` | 始终保持可部署的生产级状态；严禁直接开发或提交未经验证的破坏性代码。 |
| **开发集成分支** | `dev` | 永远保持可构建、可运行的集成基线；**严禁直接在 `dev` 上做高风险或破坏性修改**。 |
| **前端展示子分支** | `ui/<task>` | 页面布局重构、视觉改版、组件样式优化（如 `ui/frontend-revamp`）。 |
| **CMS 配置子分支** | `cms/<task>` | Sveltia CMS 集合建模、字段调整、后台自定义页面（如 `cms/config-revamp`）。 |
| **新功能子分支** | `feat/<task>` | 独立业务功能与 Worker/D1 后端接口（如 `feat/cms-inquiries`）。 |
| **缺陷修复子分支** | `fix/<task>` | Bug 修复与兼容性补丁。 |
| **规则与工程子分支** | `chore/<task>` | Agent 规则升级（`chore/agents-*`）、依赖升级、构建脚本维护。 |

> **核心原则**：使用**短生命周期任务分支**，按具体目标切出、验收通过后合回 `dev` 并删除，避免长期并存多个大型领域分支导致公共文件（`package.json`、`content.config.ts`、`AGENTS.md`）合并冲突。

---

## 2. 日常开发与破坏性实验流程

### 2.1 从 `dev` 切出子分支

```bash
git checkout dev
git checkout -b <prefix>/<task-name>
```

### 2.2 质量门禁（合入 `dev` 前必须通过）

```bash
# 1. 静态类型检查（必须 0 errors, 0 warnings）
pnpm run typecheck

# 2. 全量构建与 Pagefind 索引验证
pnpm run build
```

- **本地预览保活**：通过上述构建门禁后，确保 `pnpm run dev` 在后台持续运行（Windows 环境下需在沙盒外以常驻模式启动以保证浏览器可达），并在交付回复中附上对应页面的 `http://localhost:4321/...` 验收链接。

### 2.3 验收合入与分支清理

- **实验成功**：提交代码并合回 `dev`，随后删除已完成的短分支：
  ```bash
  git commit -m "<type>(<scope>): <description>"
  git checkout dev
  git merge --no-ff <prefix>/<task-name>
  git branch -d <prefix>/<task-name>
  ```
- **破坏性实验失败 / 放弃方案**：直接切回 `dev` 并强制删除实验分支，`dev` 毫发无损：
  ```bash
  git checkout dev
  git branch -D <prefix>/<task-name>
  ```

### 2.4 阶段性发版（`dev → main`）

当 `dev` 积累的改动经过完整回归测试并准备上线时：

```bash
git checkout main
git merge --no-ff dev
git tag milestone/<milestone-name>
```

---

## 3. Rule 与 Agent 规范的持续升级机制

项目规范（`AGENTS.md`、`.agents/rules/*.md`、`.agents/skills/`）是核心工程资产，遵循以下演进策略：

1. **模块化拆分，避免单文件膨胀**
   - `AGENTS.md` 仅保留**项目总览、核心不变量与规则索引**，避免堆砌冗长细节。
   - 按领域在 `.agents/rules/` 下维护独立小文件：
     - `git-workflow.md`：分支模型、发版门禁与规则演进流程
     - `product-development-standards.md`：Astro Schema、媒体管线与前端 UI 规范
     - 后续可按需新增 `cms-standards.md`、`worker-d1-standards.md` 等专项规则，并在 `AGENTS.md` 索引表中登记。
2. **重大规则升级走独立分支**
   - 修改全局架构规范、重构规则目录或调整分支流程时，从 `dev` 切出 `chore/agents-<topic>` 分支，完成后第一时间合入 `dev`。
   - 其他正在进行中的子分支可通过 `git merge dev`（或 `git rebase dev`）同步最新规则。
3. **日常踩坑即时沉淀**
   - 在业务子分支开发过程中，如果发现新的工程约定或纠正了 Agent 的习惯，优先使用 `/learn` 命令或顺手将精炼结论追加至对应的 `.agents/rules/*.md` 文件中，随该子分支一并合回 `dev`。
