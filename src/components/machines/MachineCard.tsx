import { ArrowRight, Gauge, Maximize2, Palette, Calendar } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { parseEntryId, type Lang } from "@/lib/meta"
import type { MachineEntry } from "@/lib/content"

export interface MachineCardProps {
  key?: React.Key
  lang: Lang
  machine: MachineEntry
  categoryName?: string
}

export function MachineCard({ lang, machine, categoryName }: MachineCardProps) {
  const { slug } = parseEntryId(machine.id)
  const m = machine.data
  const machineHref = `/${lang}/machines/${slug}`

  return (
    <Card className="group gap-0 overflow-hidden py-0 transition-all duration-300 hover:border-primary hover:shadow-md">
      {/* 设备封面实拍 (占位底色防 CLS，纯净展示，移除浮动徽标) */}
      <a href={machineHref} className="relative block overflow-hidden bg-muted">
        <AspectRatio ratio={16 / 10}>
          <img
            src={m.cover.image}
            alt={m.cover.alt || m.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>
      </a>

      {/* 头部元数据、分类 Badge 与标题 (字体放大) */}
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

      {/* 核心指标参数摘要 (响应式单列/双列，避免小屏 2 列严重截断) */}
      <CardContent className="flex-1 p-3.5 pt-1 sm:p-5 sm:pt-0">
        <div className="grid grid-cols-1 gap-2 border-t border-border/50 pt-2.5 text-xs text-muted-foreground sm:grid-cols-2">
          {m.specs?.speed && (
            <div className="flex items-center gap-1.5">
              <Gauge className="size-4 shrink-0 text-primary" />
              <span className="truncate font-medium">{m.specs.speed}</span>
            </div>
          )}
          {m.specs?.max_size && (
            <div className="flex items-center gap-1.5">
              <Maximize2 className="size-4 shrink-0 text-primary" />
              <span className="truncate font-medium">{m.specs.max_size}</span>
            </div>
          )}
          {m.specs?.colors && (
            <div className="flex items-center gap-1.5">
              <Palette className="size-4 shrink-0 text-primary" />
              <span className="truncate font-medium">{m.specs.colors}</span>
            </div>
          )}
          {m.specs?.year && (
            <div className="flex items-center gap-1.5">
              <Calendar className="size-4 shrink-0 text-primary" />
              <span className="truncate font-medium">
                {lang === "zh" ? `${m.specs.year} 年出厂` : `${m.specs.year}`}
              </span>
            </div>
          )}
        </div>
      </CardContent>

      {/* 底部行动入口 (消除 pt-0 贴顶不适感，平衡垂直内边距) */}
      <CardFooter className="mt-auto flex items-center justify-between border-t border-border/40 px-3.5 py-3 sm:px-5 sm:py-3.5">
        <span className="line-clamp-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
          {lang === "zh" ? "支持车间实地看机" : "On-site Visit Ready"}
        </span>
        <a
          href={machineHref}
          className="group/link inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline sm:text-sm"
        >
          <span>{lang === "zh" ? "技术指标" : "Specs"}</span>
          <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
        </a>
      </CardFooter>
    </Card>
  )
}
