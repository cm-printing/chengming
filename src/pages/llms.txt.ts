import type { APIRoute } from "astro"
import { getCollection } from "astro:content"
import { parseEntryId } from "@/lib/content"
import { formatLocalizedUrl } from "@/lib/nav"

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site ? site.toString().replace(/\/$/, "") : "https://www.chengmingprint.com"

  const [products, machines, articles, pages] = await Promise.all([
    getCollection("products", ({ id }) => id.startsWith("zh/")),
    getCollection("machines", ({ id }) => id.startsWith("zh/")),
    getCollection("articles", ({ data, id }) => !data.draft && id.startsWith("zh/")),
    getCollection("pages", ({ id }) => id.startsWith("zh/")),
  ])

  const content = `# 佛山市顺德区诚铭印刷有限公司 (Chengming Printing)

> 诚铭印刷是专注高端精装画册、精品包装礼盒、商业宣传品及特种纸张特种工艺研发的现代化综合印刷企业。
> 拥有德国海德堡多色对开胶印机、小森数码胶印机及全套自动化印后精加工流水线，提供从印前色彩数码管理、高保真印刷到后道特种工艺一站式定制服务。

- 官方网站: ${siteUrl}
- 联系邮箱: contact@chengmingprint.com
- 全量 AI 知识图谱 (Full Context): ${siteUrl}/llms-full.txt
- 站点地图: ${siteUrl}/sitemap-index.xml
- RSS 广播源: ${siteUrl}/rss.xml

## 核心产品与工艺体系 (Products & Craftsmanship)
${products
  .map((p) => {
    const { slug } = parseEntryId(p.id)
    const url = `${siteUrl}${formatLocalizedUrl("zh", `/products/${slug}`)}`
    const desc = p.data.description || p.data.seo?.description || "高端印刷定制解决方案"
    return `- [${p.data.title}](${url}): ${desc}`
  })
  .join("\n")}

## 智能生产与印刷设备 (Machinery & Capabilities)
${machines
  .map((m) => {
    const { slug } = parseEntryId(m.id)
    const url = `${siteUrl}${formatLocalizedUrl("zh", `/machines/${slug}`)}`
    const desc = m.data.description || m.data.seo?.description || "工业级高精度生产装备"
    return `- [${m.data.title}](${url}): ${desc}`
  })
  .join("\n")}

## 印刷工艺洞察与技术白皮书 (Craft Insights & Technical Articles)
${articles
  .slice(0, 15)
  .map((a) => {
    const { slug } = parseEntryId(a.id)
    const url = `${siteUrl}${formatLocalizedUrl("zh", `/insight/${slug}`)}`
    const desc = a.data.description || a.data.seo?.description || "印刷工艺与色彩管理深度洞察"
    return `- [${a.data.title}](${url}): ${desc}`
  })
  .join("\n")}

## 企业信息与客户服务 (Pages & Support)
${pages
  .filter((p) => !p.id.includes("home"))
  .map((page) => {
    const { slug } = parseEntryId(page.id)
    const url = `${siteUrl}${formatLocalizedUrl("zh", `/${slug}`)}`
    return `- [${page.data.title}](${url}): ${page.data.description || "企业与客户服务详情"}`
  })
  .join("\n")}
- [帮助支持中心](${siteUrl}/help): 涵盖包装印刷全流程咨询与常见疑问解答
`

  return new Response(content.trim() + "\n", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
