import { Card } from "@/components/ui/card"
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
    <Card className="group flex flex-col gap-0 overflow-hidden rounded-2xl border border-border/80 bg-card p-0 shadow-xs transition-all duration-300 hover:border-primary/60 hover:shadow-md">
      {/* 封面图片区 */}
      <a
        href={productHref}
        className="relative block overflow-hidden rounded-t-2xl bg-muted"
      >
        <AspectRatio ratio={3 / 2}>
          <img
            src={p.cover.image}
            alt={p.cover.alt || p.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>
      </a>

      {/* 标题与描述信息 */}
      <div className="flex flex-1 flex-col gap-2 p-3.5 sm:p-4">
        {/* 分类与状态标签 */}
        <div className="flex flex-wrap items-center gap-1.5">
          {categoryName && (
            <Badge className="items-center rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-medium text-primary-foreground hover:bg-primary/80">
              {categoryName}
            </Badge>
          )}
          {p.inquiry_status && (
            <Badge
              variant="secondary"
              className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground hover:bg-muted"
            >
              {p.inquiry_status}
            </Badge>
          )}
        </div>

        {/* 产品标题及 SKU */}
        <h3 className="line-clamp-2 font-heading text-xs leading-snug font-bold text-foreground transition-colors group-hover:text-primary sm:text-sm">
          <a href={productHref}>
            {p.title}
            {/* {p.sku && (
              <span className="ml-1 font-semibold text-foreground/90 transition-colors group-hover:text-primary">
                [{p.sku}]
              </span>
            )} */}
          </a>
        </h3>

        {/* 描述信息 */}
        {p.description && (
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {p.description}
          </p>
        )}
      </div>
    </Card>
  )
}
