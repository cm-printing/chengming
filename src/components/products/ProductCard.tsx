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
    <Card className="group flex flex-col overflow-hidden border-border/70 bg-card pt-0 transition-all duration-300 hover:border-primary hover:bg-secondary hover:shadow-lg">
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
      </a>
      {/* 标题与描述 */}
      <CardHeader className="flex flex-col gap-1 p-3 pb-2.5 sm:gap-1.5 sm:p-4 sm:pb-3">
        <div className="flex flex-wrap gap-1 sm:top-2.5 sm:left-2.5 sm:gap-1.5">
          {categoryName && (
            <Badge className="bg-primary/90 px-1.5 py-0.5 text-[10px] font-medium shadow-xs backdrop-blur-md sm:px-2 sm:text-[11px]">
              {categoryName}
            </Badge>
          )}
          {p.inquiry_status && (
            <Badge
              variant="secondary"
              className="bg-secondary px-1.5 py-0.5 text-[9px] shadow-xs sm:px-2 sm:text-[10px]"
            >
              {p.inquiry_status}
            </Badge>
          )}
        </div>
        <h3 className="line-clamp-2 font-heading text-xs leading-snug font-bold text-foreground transition-colors group-hover:text-primary sm:text-sm">
          <a href={productHref}>{p.title}</a>
        </h3>
        {p.description && (
          <p className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
            {p.description}
          </p>
        )}
      </CardHeader>
    </Card>
  )
}
