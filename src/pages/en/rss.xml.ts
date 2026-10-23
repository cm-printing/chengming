import rss from "@astrojs/rss"
import type { APIContext } from "astro"
import { getCollection } from "astro:content"
import { parseEntryId } from "@/lib/content"
import { formatLocalizedUrl } from "@/lib/nav"

export async function GET(context: APIContext) {
  const articles = await getCollection("articles", ({ data, id }) => {
    return !data.draft && id.startsWith("en/")
  })

  const sortedArticles = articles.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  )

  return rss({
    title: "Chengming Printing | Craft Insights & Industry News",
    description:
      "Latest printing craft innovations, packaging engineering whitepapers, and enterprise updates from Chengming Printing.",
    site: context.site || "https://www.chengmingprint.com",
    customData: "<language>en-US</language>",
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
