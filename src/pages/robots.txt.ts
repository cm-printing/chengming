import type { APIRoute } from "astro"

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site ? site.toString().replace(/\/$/, "") : "https://www.chengmingprint.com"

  const robots = `User-agent: *
Allow: /
Disallow: /admin/

# Sitemap & LLMs discovery
Sitemap: ${siteUrl}/sitemap-index.xml
# LLMs: ${siteUrl}/llms.txt
`

  return new Response(robots, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  })
}
