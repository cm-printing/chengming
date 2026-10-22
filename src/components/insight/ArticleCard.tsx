import { Calendar } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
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

  // 格式化发布日期
  const formattedDate = new Date(a.date).toLocaleDateString(
    lang === "zh" ? "zh-CN" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  )

  return (
    <Card className="group flex flex-col gap-0 overflow-hidden rounded-xl border border-border/70 bg-card py-0 transition-all duration-300 hover:border-primary/40 hover:shadow-md">
      {/* 封面配图 (移除封面浮动分类 Badge，占位底色防 CLS) */}
      <a href={articleHref} className="relative block overflow-hidden bg-muted">
        <AspectRatio ratio={16 / 9}>
          <img
            src={a.cover.image}
            alt={a.cover.alt || a.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>
      </a>

      {/* 标题与日期 (保障 date 完整展示不折行，categoryName 超出时以省略号收尾) */}
      <CardHeader className="flex flex-col gap-2 p-4 pb-2 sm:p-5 sm:pb-2">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground sm:text-sm">
          {categoryName && (
            <Badge
              variant="default"
              className="min-w-0 max-w-[140px] truncate bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground shadow-2xs hover:bg-primary/90"
              title={categoryName}
            >
              {categoryName}
            </Badge>
          )}
          <span className="flex shrink-0 items-center gap-1.5 font-medium whitespace-nowrap">
            <Calendar className="size-3.5 text-primary" />
            <time dateTime={new Date(a.date).toISOString()}>
              {formattedDate}
            </time>
          </span>
        </div>

        {/* 标题 (移除标题下划线动画) */}
        <h3 className="line-clamp-2 font-heading text-base leading-snug font-bold text-foreground transition-colors group-hover:text-primary sm:text-lg">
          <a href={articleHref}>{a.title}</a>
        </h3>

        {/* 标题与描述文本之间的分割线及动画 */}
        <div className="relative mt-0.5 border-t border-border/50 pt-2">
          {/* 与分割线重叠的滑动动画下划线 */}
          <div className="absolute inset-x-0 -top-px h-[1.5px] origin-right scale-x-0 bg-primary transition-transform duration-700 ease-out group-hover:origin-left group-hover:scale-x-100" />

          {a.description && (
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {a.description}
            </p>
          )}
        </div>
      </CardHeader>

      {/* 分类 Badge 与标签列表 (分类 Badge 置于 tag 前方) */}
      <CardContent className="flex-1 p-4 pt-1 sm:p-5 sm:pt-1">
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {a.tags &&
            a.tags.length > 0 &&
            a.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="rounded-md border border-border/50 bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}
