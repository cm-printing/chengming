import { ArrowRight, Calendar, User, Flame } from "lucide-react"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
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
    <Card className="group flex flex-col overflow-hidden border-border/70 bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-md">
      {/* 封面配图 */}
      <a href={articleHref} className="block relative overflow-hidden bg-muted">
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
            <Badge variant="secondary" className="backdrop-blur-md bg-background/90 text-[11px] font-medium shadow-xs">
              {categoryName}
            </Badge>
          )}
          {a.is_hot && (
            <Badge className="bg-destructive text-destructive-foreground text-[10px] font-semibold shadow-xs">
              <Flame className="mr-0.5 size-3 fill-current" />
              HOT
            </Badge>
          )}
        </div>
      </a>

      {/* 标题与日期 */}
      <CardHeader className="p-4 pb-2 flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="size-3 text-primary" />
            <time dateTime={new Date(a.date).toISOString()}>{formattedDate}</time>
          </span>
          {a.author && (
            <>
              <span>•</span>
              <span className="flex items-center gap-1">
                <User className="size-3" />
                <span>{a.author}</span>
              </span>
            </>
          )}
        </div>

        <h3 className="line-clamp-2 font-heading text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          <a href={articleHref}>{a.title}</a>
        </h3>

        {a.description && (
          <p className="line-clamp-2 text-xs text-muted-foreground leading-relaxed">
            {a.description}
          </p>
        )}
      </CardHeader>

      {/* 标签列表 */}
      <CardContent className="p-4 pt-1 flex-1">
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

      {/* 底部阅读更多 */}
      <CardFooter className="p-4 pt-0 border-t border-border/40 mt-auto flex items-center justify-between">
        <span className="text-[11px] text-muted-foreground">
          {lang === "zh" ? "技术专栏" : "Industry Insight"}
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs font-semibold text-primary hover:text-primary hover:bg-primary/10 gap-1 px-2"
          render={<a href={articleHref} />}
        >
          <span>{lang === "zh" ? "阅读全文" : "Read More"}</span>
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </CardFooter>
    </Card>
  )
}
