import { ArrowRight } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { parseEntryId, type Lang } from "@/lib/meta"
import { cleanAltText, resolveImageSrc } from "@/lib/image"
import { formatLocalizedUrl } from "@/lib/nav"
import type { MachineEntry } from "@/lib/content"

export interface MachineCardProps {
  key?: React.Key
  lang: Lang
  machine: MachineEntry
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

export function MachineCard({
  lang,
  machine,
  categoryName,
  optimizedCover,
  loading,
  priority,
}: MachineCardProps) {
  const { slug } = parseEntryId(machine.id)
  const m = machine.data
  const machineHref = formatLocalizedUrl(lang, `/machines/${slug}`)

  return (
    <Card className="group gap-0 overflow-hidden py-0 transition-all duration-300 hover:border-primary hover:shadow-md">
      {/* 设备封面实拍 (占位底色防 CLS) */}
      <a href={machineHref} className="relative block overflow-hidden bg-muted">
        <AspectRatio ratio={16 / 10}>
          <img
            src={
              resolveImageSrc(optimizedCover?.src) ||
              resolveImageSrc(m.cover?.image) ||
              "/placeholder.svg"
            }
            srcSet={optimizedCover?.srcSet}
            width={optimizedCover?.width || 640}
            height={optimizedCover?.height || 400}
            decoding="async"
            fetchPriority={priority ? "high" : "low"}
            alt={cleanAltText(m.cover.alt, m.title)}
            loading={priority ? "eager" : (loading ?? "lazy")}
            data-image-component=""
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>
      </a>

      {/* 头部元数据、分类 Badge 与标题 */}
      <CardHeader className="flex flex-col p-3.5 pb-0 sm:p-5 sm:pb-3">
        {/* 分类 Badge 居前 (主分类高光实心)，品牌与在售次级样式 */}
        <div className="flex flex-wrap items-center gap-1.5">
          {categoryName && <Badge variant="default">{categoryName}</Badge>}
          {m.brand && <Badge variant="secondary">{m.brand}</Badge>}
          {m.for_sale && (
            <Badge
              variant="outline"
              className="border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
            >
              {lang === "zh" ? "对外销售" : "For Sale"}
            </Badge>
          )}
        </div>

        {/* 机台主标题 */}
        <h3 className="line-clamp-2 font-heading text-base leading-snug font-bold text-foreground transition-colors group-hover:text-primary sm:text-lg">
          <a href={machineHref}>{m.title}</a>
        </h3>
      </CardHeader>

      {/* 核心指标参数摘要 (标题与参数间带有重叠滑动的动画分割线) */}
      <CardContent className="flex-1 p-3.5 pt-1 sm:p-5 sm:pt-0">
        <div className="relative border-t border-border/50 pt-2.5">
          {/* 与分割线重叠的滑动动画下划线 */}
          <div className="absolute inset-x-0 -top-px h-px origin-right scale-x-0 bg-primary transition-transform duration-700 ease-out group-hover:origin-left group-hover:scale-x-100" />

          <div className="grid grid-cols-1 gap-2 text-xs text-muted-foreground sm:grid-cols-2">
            {Array.isArray(m.specs) &&
              m.specs.slice(0, 4).map((spec, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 overflow-hidden"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-primary/60" />
                  <span className="shrink-0 text-muted-foreground/85">
                    {spec.label}:
                  </span>
                  <span className="truncate font-medium text-foreground">
                    {spec.value}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </CardContent>

      {/* 底部行动入口：删除「支持车间实地看机」，两边对齐 */}
      <CardFooter className="mt-auto border-t border-border/40 p-0">
        <a
          href={machineHref}
          className="group/footer flex w-full items-center justify-between px-3.5 py-3 text-xs font-semibold text-primary transition-colors hover:bg-muted/30 sm:px-5 sm:py-3.5 sm:text-sm"
        >
          <span>{lang === "zh" ? "技术指标" : "Technical Specs"}</span>
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </CardFooter>
    </Card>
  )
}
