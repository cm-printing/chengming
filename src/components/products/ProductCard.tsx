import { Card, CardContent } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { parseEntryId, type Lang } from "@/lib/meta"
import { cleanAltText, resolveImageSrc } from "@/lib/image"
import { formatLocalizedUrl } from "@/lib/nav"
import type { ProductEntry } from "@/lib/content"

export interface ProductCardProps {
  lang: Lang
  product: ProductEntry
  categoryName?: string
  optimizedCover?: {
    src: string
    srcSet?: string
    width?: number
    height?: number
  }
  loading?: "lazy" | "eager"
  priority?: boolean
}

export function ProductCard({
  lang,
  product,
  categoryName,
  optimizedCover,
  loading,
  priority,
}: ProductCardProps) {
  const { slug } = parseEntryId(product.id)
  const p = product.data
  const productHref = formatLocalizedUrl(lang, `/products/${slug}`)

  return (
    <Card className="group gap-0 p-0 transition-all duration-300 hover:border-primary hover:bg-secondary hover:shadow-md">
      {/* 封面图片区 */}
      <a
        href={productHref}
        className="relative block overflow-hidden rounded-t-2xl bg-muted"
      >
        <AspectRatio ratio={3 / 2}>
          <img
            src={
              resolveImageSrc(optimizedCover?.src) ||
              resolveImageSrc(p.cover?.image) ||
              "/placeholder.svg"
            }
            srcSet={optimizedCover?.srcSet}
            width={optimizedCover?.width || 600}
            height={optimizedCover?.height || 400}
            decoding="async"
            fetchPriority={priority ? "high" : "low"}
            alt={cleanAltText(p.cover.alt, p.title)}
            loading={priority ? "eager" : (loading ?? "lazy")}
            data-image-component=""
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>
      </a>

      {/* 标题与描述信息 */}
      <CardContent className="p-3 md:p-4">
        {/* 分类与状态标签 (Badge 限制最大容器宽度，超长截断并以省略号...展示) */}
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {categoryName && (
            <Badge
              className="max-w-full min-w-0 shrink justify-start"
              title={categoryName}
            >
              <span className="block truncate text-left">{categoryName}</span>
            </Badge>
          )}
          {p.inquiry_status && (
            <Badge
              variant="secondary"
              className="max-w-full min-w-0 shrink justify-start"
              title={p.inquiry_status}
            >
              <span className="block truncate text-left">
                {p.inquiry_status}
              </span>
            </Badge>
          )}
        </div>

        {/* 标签与标题之间的分割线，在分割线上执行滑动展开动画 */}
        <div className="relative mt-2.5 border-t border-border/50 pt-2">
          {/* 与分割线重叠的滑动动画下划线 */}
          <div className="absolute inset-x-0 -top-px h-px origin-right scale-x-0 bg-primary transition-transform duration-700 ease-out group-hover:origin-left group-hover:scale-x-100" />

          {/* 产品标题 (已移除标题下划线动画) */}
          <h3 className="line-clamp-2 font-heading text-sm leading-snug font-bold text-foreground transition-colors group-hover:text-primary">
            <a href={productHref}>{p.title}</a>
          </h3>
        </div>
      </CardContent>
    </Card>
  )
}
