// @ts-nocheck

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"

/**
 * 本地开发模式下的 Vite API 中间件
 * 将 /api/* 接口无缝桥接至 Hono Worker 应用，无需等待 Cloudflare 部署即可本地调试
 */
function devApiPlugin() {
  return {
    name: "dev-api-middleware",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && req.url.startsWith("/api/")) {
          try {
            const { default: workerApp } = await server.ssrLoadModule("/src/worker/index.ts")

            const protocol = req.headers["x-forwarded-proto"] || "http"
            const host = req.headers.host || "localhost:4321"
            const fullUrl = `${protocol}://${host}${req.url}`

            let body = undefined
            if (req.method !== "GET" && req.method !== "HEAD") {
              const chunks = []
              for await (const chunk of req) {
                chunks.push(chunk)
              }
              body = Buffer.concat(chunks)
            }

            const webReq = new Request(fullUrl, {
              method: req.method,
              headers: req.headers,
              body,
            })

            const devEnv = {
              CF_TURNSTILE_SECRET_KEY:
                process.env.CF_TURNSTILE_SECRET_KEY ||
                "1x0000000000000000000000000000000AA",
            }

            const response = await workerApp.fetch(webReq, devEnv)
            res.statusCode = response.status
            response.headers.forEach((val, key) => {
              res.setHeader(key, val)
            })
            const buffer = Buffer.from(await response.arrayBuffer())
            res.end(buffer)
          } catch (err) {
            console.error("[DEV API ERROR]:", err)
            res.statusCode = 500
            res.setHeader("Content-Type", "application/json")
            res.end(JSON.stringify({ success: false, error: "Dev API Error" }))
          }
        } else {
          next()
        }
      })
    },
  }
}

// https://astro.build/config
export default defineConfig({
  site: "https://www.chengmingprint.com",
  image: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "fastly.picsum.photos",
      },
      {
        protocol: "https",
        hostname: "commondatastorage.googleapis.com",
      },
    ],
  },
  vite: {
    plugins: [tailwindcss(), devApiPlugin()],
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes("/admin") && !page.includes("/demo"),
      i18n: {
        defaultLocale: "zh",
        locales: {
          zh: "zh-CN",
          en: "en-US",
        },
      },
    }),
  ],
})
