import { Layers, ArrowRight } from "lucide-react"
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
import type { ProductEntry } from "@/lib/content"

export interface ProductCardProps {
  lang: Lang
  product: ProductEntry
  categoryName?: string
}

export function ProductCard({ lang, product, categoryName }: ProductCardProps) {
  const { slug } = parseEntryId(product.id)
  const p = product.data
  const productHref = `/${lang}/products/${slug}`

  return (
    <Card className="group flex flex-col overflow-hidden border-border/70 bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-md">
      {/* 封面图片区 */}
      <a href={productHref} className="block relative overflow-hidden bg-muted">
        <AspectRatio ratio={3 / 2}>
          <img
            src={p.cover.image}
            alt={p.cover.alt || p.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>

        {/* 顶部悬浮 Badge */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {categoryName && (
            <Badge variant="secondary" className="backdrop-blur-md bg-background/90 text-[11px] font-medium shadow-xs">
              {categoryName}
            </Badge>
          )}
          {p.inquiry_status && (
            <Badge className="bg-primary/90 text-primary-foreground text-[10px] shadow-xs">
              {p.inquiry_status}
            </Badge>
          )}
        </div>
      </a>

      {/* 标题与描述 */}
      <CardHeader className="p-4 pb-2 flex flex-col gap-1.5">
        {p.sku && (
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider">
            {p.sku}
          </span>
        )}
        <h3 className="line-clamp-2 font-heading text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          <a href={productHref}>{p.title}</a>
        </h3>
        {p.description && (
          <p className="line-clamp-2 text-xs text-muted-foreground leading-relaxed">
            {p.description}
          </p>
        )}
      </CardHeader>

      {/* 核心规格参数标签摘要 */}
      <CardContent className="p-4 pt-1 flex-1">
        <div className="flex flex-wrap gap-1.5 pt-1">
          {p.specs?.binding && (
            <span className="inline-flex items-center gap-1 rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
              <Layers className="size-3" />
              <span>{p.specs.binding}</span>
            </span>
          )}
          {p.specs?.dimensions && (
            <span className="rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
              {p.specs.dimensions}
            </span>
          )}
          {p.specs?.page_count && (
            <span className="rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
              {p.specs.page_count}P
            </span>
          )}
        </div>
      </CardContent>

      {/* 底部行动按钮 */}
      <CardFooter className="p-4 pt-0 border-t border-border/40 mt-auto flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
          {p.brand || "诚铭印刷"}
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs font-semibold text-primary hover:text-primary hover:bg-primary/10 gap-1 px-2"
          render={<a href={productHref} />}
        >
          <span>{lang === "zh" ? "查看工艺" : "Details"}</span>
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </CardFooter>
    </Card>
  )
}
