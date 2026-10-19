import { Layers } from "lucide-react"
import { Card, CardHeader } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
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
    <Card className="group flex flex-col overflow-hidden border-border/70 bg-card pt-0 transition-all duration-300 hover:border-primary/40 hover:bg-secondary hover:shadow-lg">
      {/* 封面图片区 */}
      <a href={productHref} className="relative block overflow-hidden bg-muted">
        <AspectRatio ratio={3 / 2}>
          <img
            src={p.cover.image}
            alt={p.cover.alt || p.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>

        {/* 顶部悬浮 Badge */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 flex flex-wrap gap-1 sm:gap-1.5">
          {categoryName && (
            <Badge
              variant="secondary"
              className="bg-background/90 text-[10px] sm:text-[11px] font-medium shadow-xs backdrop-blur-md px-1.5 sm:px-2 py-0.5"
            >
              {categoryName}
            </Badge>
          )}
          {p.inquiry_status && (
            <Badge className="bg-primary/90 text-[9px] sm:text-[10px] text-primary-foreground shadow-xs px-1.5 sm:px-2 py-0.5">
              {p.inquiry_status}
            </Badge>
          )}
        </div>
      </a>
      {/* 标题与描述 */}
      <CardHeader className="flex flex-col gap-1 sm:gap-1.5 p-3 sm:p-4 pb-2.5 sm:pb-3">
        {p.sku && (
          <span className="font-mono text-[10px] sm:text-[11px] tracking-wider text-muted-foreground uppercase">
            {p.sku}
          </span>
        )}
        <h3 className="line-clamp-2 font-heading text-xs sm:text-sm leading-snug font-bold text-foreground transition-colors group-hover:text-primary">
          <a href={productHref}>{p.title}</a>
        </h3>
        {p.description && (
          <p className="line-clamp-2 text-[11px] sm:text-xs leading-relaxed text-muted-foreground hidden xs:block">
            {p.description}
          </p>
        )}
        <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-1">
          {p.specs?.binding && (
            <span className="inline-flex items-center gap-1 rounded bg-muted px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] text-muted-foreground">
              <Layers className="size-2.5 sm:size-3" />
              <span className="truncate max-w-[80px] sm:max-w-none">{p.specs.binding}</span>
            </span>
          )}
          {p.specs?.dimensions && (
            <span className="rounded bg-muted px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] text-muted-foreground">
              {p.specs.dimensions}
            </span>
          )}
          {p.specs?.page_count && (
            <span className="rounded bg-muted px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] text-muted-foreground">
              {p.specs.page_count}P
            </span>
          )}
        </div>
      </CardHeader>
    </Card>
  )
}
