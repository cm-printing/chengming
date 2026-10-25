---
name: turnstile
description: Cloudflare Turnstile bot protection integration, secret management, and siteverify guidelines for Astro + Cloudflare Workers.
---

# Cloudflare Turnstile Integration Skill

本指南记录诚铭印刷官方网站中集成 Cloudflare Turnstile 人机验证与 Cloudflare Worker / D1 后端验证的架构与操作规约。

## 1. 双 Key 职责与存储规范

| 密钥类型 | 变量名 | 存放位置 | 作用与敏感度 |
| :--- | :--- | :--- | :--- |
| **前端公钥 (Site Key)** | `PUBLIC_TURNSTILE_SITE_KEY` | `.env` (本地构建) 与 `wrangler.json` `vars` | 公开。Astro SSG 在打包时内联至客户端 React 组件，供浏览器向 Cloudflare 请求渲染人机挑战小部件。 |
| **后端私钥 (Secret Key)** | `CF_TURNSTILE_SECRET_KEY` / `TURNSTILE_SECRET` | 线上 Worker 加密 Secret Store 与本地 `.dev.vars` | **绝密**。严禁提交至 Git。由 Cloudflare Worker 在 `/api/contact` 服务端调用 `challenges.cloudflare.com/turnstile/v0/siteverify` 校验 Token。 |

## 2. 核心架构流转

1. **前端交互**：
   - 组件：`src/components/common/TurnstileWidget.tsx` 动态加载 `challenges.cloudflare.com/turnstile/v0/api.js`。
   - 表单：`src/components/common/ContactForm.tsx` 监听验证回调获得 `turnstileToken` 并附加到提交载荷。
2. **服务端验证**：
   - 工具：`src/lib/turnstile.ts` 中的 `verifyTurnstileToken` 执行 Canonical Siteverify。
   - 校验项：Token 长度边界 (1~2048 字符)、HTTP 状态、`success === true`、Action 动作比对、Hostname 域名白名单比对。
3. **入库持久化**：
   - 数据库：Cloudflare D1 (`chengming`) 中的 `contacts` 数据表。

## 3. 部署与维护命令

```bash
# 1. 远端数据库迁移
pnpm exec wrangler d1 migrations apply chengming --remote

# 2. 线上 Secret 注入
pnpm exec wrangler secret put CF_TURNSTILE_SECRET_KEY --name chengming

# 3. 编译与全量部署 (静态资源 + Worker)
pnpm run build
pnpm exec wrangler deploy
```
