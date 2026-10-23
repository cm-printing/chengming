import rss from "@astrojs/rss"
import type { APIContext } from "astro"
import { getCollection } from "astro:content"
import { parseEntryId } from "@/lib/content"
import { formatLocalizedUrl } from "@/lib/nav"

export async function GET(context: APIContext) {
  const articles = await getCollection("articles", ({ data, id }) => {
    return !data.draft && id.startsWith("zh/")
  })

  const sortedArticles = articles.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  )

  return rss({
    title: "诚铭印刷 | 印刷工艺洞察与行业资讯",
    description:
      "佛山市顺德区诚铭印刷有限公司最新技术洞察、包装印刷工艺白皮书与新闻动态。",
    site: context.site || "https://www.chengmingprint.com",
    customData: "<language>zh-CN</language>",
    items: sortedArticles.map((article) => {
      const { lang, slug } = parseEntryId(article.id)
      return {
        title: article.data.title,
        pubDate: article.data.date,
        description:
          article.data.description || article.data.seo?.description || "",
        link: formatLocalizedUrl(lang, `/insight/${slug}`),
      }
    }),
  })
}
