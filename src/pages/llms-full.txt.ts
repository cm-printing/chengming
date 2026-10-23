import type { APIRoute } from "astro"
import { getCollection } from "astro:content"
import { parseEntryId } from "@/lib/content"
import { formatLocalizedUrl } from "@/lib/nav"

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site ? site.toString().replace(/\/$/, "") : "https://www.chengmingprint.com"

  const [products, machines, articles, pages] = await Promise.all([
    getCollection("products"),
    getCollection("machines"),
    getCollection("articles", ({ data }) => !data.draft),
    getCollection("pages"),
  ])

  // 按中文提取核心知识条目
  const zhProducts = products.filter((p) => p.id.startsWith("zh/"))
  const zhMachines = machines.filter((m) => m.id.startsWith("zh/"))
  const zhArticles = articles.filter((a) => a.id.startsWith("zh/"))
  const zhPages = pages.filter((p) => p.id.startsWith("zh/") && !p.id.includes("home"))

  let output = `# 佛山市顺德区诚铭印刷有限公司 全量知识库 (Full Context)

> 本文档为大型语言模型 (LLMs) 与 AI 智能体检索诚铭印刷产品体系、工艺规格、设备参数与行业白皮书的完整知识索引。

- 网站主页: ${siteUrl}
- 商务洽谈邮箱: contact@chengmingprint.com
- 技术支持与报价: +86 (757) 8888-6666
- 工厂地址: 广东省佛山市南海区诚铭现代印刷工业园 1-3 号厂区
- 基础 LLMS 索引: ${siteUrl}/llms.txt

---

## 1. 企业关于与核心服务体系
`

  for (const p of zhPages) {
    const { slug } = parseEntryId(p.id)
    const url = `${siteUrl}${formatLocalizedUrl("zh", `/${slug}`)}`
    output += `\n### ${p.data.title}\n- 永久链接: ${url}\n- 概述: ${p.data.description || "无"}\n`
    if (p.body) {
      const cleanBody = p.body.replace(/---[\s\S]*?---/, "").trim().slice(0, 800)
      output += `${cleanBody}\n`
    }
  }

  output += `\n---\n\n## 2. 印刷产品与工艺体系详情\n`

  for (const prod of zhProducts) {
    const { slug } = parseEntryId(prod.id)
    const url = `${siteUrl}${formatLocalizedUrl("zh", `/products/${slug}`)}`
    output += `\n### [产品] ${prod.data.title}\n`
    output += `- 访问链接: ${url}\n`
    output += `- 产品分类: ${prod.data.category}\n`
    if (prod.data.description) output += `- 简介: ${prod.data.description}\n`
    if (prod.data.specs) {
      const s = prod.data.specs
      output += `- 规格参数:\n`
      if (s.dimensions) output += `  * 开本尺寸: ${s.dimensions}\n`
      if (s.cover_paper) output += `  * 封面纸张: ${s.cover_paper}\n`
      if (s.inner_paper) output += `  * 内页纸张: ${s.inner_paper}\n`
      if (s.binding) output += `  * 装订方式: ${s.binding}\n`
      if (s.cover_finish) output += `  * 封面工艺: ${s.cover_finish}\n`
      if (s.page_count) output += `  * 总印页数: ${s.page_count}P\n`
    }
  }

  output += `\n---\n\n## 3. 设备装备与自动化产能矩阵\n`

  for (const mach of zhMachines) {
    const { slug } = parseEntryId(mach.id)
    const url = `${siteUrl}${formatLocalizedUrl("zh", `/machines/${slug}`)}`
    output += `\n### [设备] ${mach.data.title}\n`
    output += `- 访问链接: ${url}\n`
    if (mach.data.brand) output += `- 品牌厂商: ${mach.data.brand}\n`
    if (mach.data.description) output += `- 概述: ${mach.data.description}\n`
    if (mach.data.specs && mach.data.specs.length > 0) {
      output += `- 关键性能参数:\n`
      for (const spec of mach.data.specs) {
        output += `  * ${spec.label}: ${spec.value}\n`
      }
    }
  }

  output += `\n---\n\n## 4. 印刷技术洞察与白皮书精选\n`

  for (const art of zhArticles.slice(0, 30)) {
    const { slug } = parseEntryId(art.id)
    const url = `${siteUrl}${formatLocalizedUrl("zh", `/insight/${slug}`)}`
    output += `\n### [技术文章] ${art.data.title}\n`
    output += `- 访问链接: ${url}\n`
    output += `- 发布日期: ${art.data.date.toISOString().slice(0, 10)}\n`
    if (art.data.description) output += `- 摘要: ${art.data.description}\n`
  }

  return new Response(output.trim() + "\n", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
