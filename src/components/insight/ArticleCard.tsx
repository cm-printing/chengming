import { ArrowRight, Calendar, User, Flame } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { parseEntryId, type Lang } from "@/lib/meta"
import type { ArticleEntry } from "@/lib/content"

export interface ArticleCardProps {
  lang: Lang
  article: ArticleEntry
  categoryName?: string
}

export function ArticleCard({ lang, article, categoryName }: ArticleCardProps) {
  const { slug } = parseEntryId(article.id)
  const a = article.data
  const articleHref = `/${lang}/insight/${slug}`

  // 格式化日期
  const formattedDate = new Date(a.date).toLocaleDateString(
    lang === "zh" ? "zh-CN" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  )

  return (
    <Card className="group flex flex-col gap-0 overflow-hidden border-border/70 bg-card py-0 transition-all duration-300 hover:border-primary/40 hover:shadow-md">
      {/* 封面配图 */}
      <a href={articleHref} className="relative block overflow-hidden bg-muted">
        <AspectRatio ratio={16 / 9}>
          <img
            src={a.cover.image}
            alt={a.cover.alt || a.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>

        {/* 顶部标签 */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {categoryName && (
            <Badge
              variant="secondary"
              className="bg-background/90 text-[11px] font-medium shadow-xs backdrop-blur-md"
            >
              {categoryName}
            </Badge>
          )}
        </div>
      </a>

      {/* 标题与日期 */}
      <CardHeader className="flex flex-col gap-1.5 p-4 pb-2">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="size-3 text-primary" />
            <time dateTime={new Date(a.date).toISOString()}>
              {formattedDate}
            </time>
          </span>
        </div>

        <h3 className="line-clamp-2 font-heading text-base leading-snug font-bold text-foreground transition-colors group-hover:text-primary">
          <a href={articleHref}>{a.title}</a>
        </h3>

        {a.description && (
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {a.description}
          </p>
        )}
      </CardHeader>

      {/* 标签列表 */}
      <CardContent className="flex-1 p-4 pt-1">
        {a.tags && a.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {a.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
