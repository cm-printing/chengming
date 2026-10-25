/// <reference types="@cloudflare/workers-types" />
import { Hono } from "hono"
import { cors } from "hono/cors"
import { validateContactSubmission } from "../lib/schema/contact.ts"
import { verifyTurnstileToken } from "../lib/turnstile.ts"

export interface Env {
  DB?: D1Database
  ASSETS: Fetcher
  CF_TURNSTILE_SECRET_KEY?: string
  TURNSTILE_SECRET?: string
  TURNSTILE_HOSTNAMES?: string
}

const app = new Hono<{ Bindings: Env }>()

// 启用 CORS
app.use("/api/*", cors())

// 健康检查端点
app.get("/api/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    hasDb: !!c.env.DB,
  })
})

// 表单提交接口
app.post("/api/contact", async (c) => {
  try {
    const body = await c.req.json().catch(() => null)
    if (!body) {
      return c.json(
        { success: false, error: "Invalid JSON request body" },
        400
      )
    }

    // 1. Zod 字段与蜜罐校验
    const validation = validateContactSubmission(body)
    if (!validation.success) {
      if ((validation as any).isBot) {
        // 机器人静默假成功，不入库也不报错
        return c.json({
          success: true,
          message: "Thank you for your message.",
        })
      }
      return c.json(
        {
          success: false,
          error: "Validation failed",
          fields: validation.errors,
        },
        400
      )
    }

    const data = validation.data
    const secretKey =
      c.env.CF_TURNSTILE_SECRET_KEY ||
      c.env.TURNSTILE_SECRET ||
      "1x0000000000000000000000000000000AA"
    const clientIp =
      c.req.header("cf-connecting-ip") || c.req.header("x-forwarded-for") || ""

    const allowedHostnames = c.env.TURNSTILE_HOSTNAMES
      ? c.env.TURNSTILE_HOSTNAMES.split(",")
          .map((h) => h.trim())
          .filter(Boolean)
      : undefined

    // 2. Cloudflare Turnstile 人机验证 (Canonical Siteverify)
    const turnstileResult = await verifyTurnstileToken(
      data.turnstileToken,
      secretKey,
      clientIp,
      {
        expectedAction: "contact",
        allowedHostnames,
      }
    )

    if (!turnstileResult.success) {
      console.error("[TURNSTILE VERIFY FAILED]:", {
        error: turnstileResult.error,
        hostname: turnstileResult.hostname,
        clientIp,
      })
      return c.json(
        {
          success: false,
          error: "人机验证失败，请重试 / Turnstile verification failed",
          details: turnstileResult.error,
        },
        403
      )
    }

    // 3. 保存到 Cloudflare D1 数据库
    if (c.env.DB) {
      const userAgent = c.req.header("user-agent") || ""
      await c.env.DB.prepare(
        `INSERT INTO contacts (
          first_name, last_name, email, phone, company, message, 
          source, product_sku, product_title, ip, user_agent
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          data.firstName,
          data.lastName,
          data.email,
          data.phone || null,
          data.company || null,
          data.message,
          data.source || "contact_page",
          data.productSku || null,
          data.productTitle || null,
          clientIp,
          userAgent
        )
        .run()
    } else {
      console.warn(
        "[WARN] Cloudflare D1 binding (DB) is not attached. Mocking submission:",
        data.email
      )
    }

    return c.json({
      success: true,
      message: "表单提交成功 / Form submitted successfully",
    })
  } catch (err: any) {
    console.error("Contact submission error:", err)
    return c.json(
      {
        success: false,
        error: "服务器处理异常，请稍后重试 / Internal server error",
        message: err?.message,
      },
      500
    )
  }
})

// 静态页面与 404 智能多语言兜底拦截
app.all("*", async (c) => {
  const response = await c.env.ASSETS.fetch(c.req.raw)

  // 当访问不存在的页面时 (HTTP 404)
  if (response.status === 404) {
    const pathname = c.req.path

    // 若请求的是 API 路由且未匹配，返回 JSON 404
    if (pathname.startsWith("/api/")) {
      return c.json({ success: false, error: "API route not found" }, 404)
    }

    // 根据请求 URL 前缀判断语言偏好，拉取对应语言的 404 页面
    const isEn = pathname.startsWith("/en/") || pathname === "/en"
    const target404Path = isEn ? "/en/404/" : "/404.html"
    const targetUrl = new URL(target404Path, c.req.url)

    let notFoundRes = await c.env.ASSETS.fetch(new Request(targetUrl, c.req.raw))
    if (!notFoundRes.ok && isEn) {
      // 若英文 404 缺失，兜底回退到主站 /404.html
      const fallbackUrl = new URL("/404.html", c.req.url)
      notFoundRes = await c.env.ASSETS.fetch(new Request(fallbackUrl, c.req.raw))
    }

    if (notFoundRes.ok) {
      const headers = new Headers(notFoundRes.headers)
      headers.set("content-type", "text/html; charset=utf-8")
      return new Response(notFoundRes.body, {
        status: 404,
        statusText: "Not Found",
        headers,
      })
    }
  }

  return response
})

export default app
