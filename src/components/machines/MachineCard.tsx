import { ArrowRight, Gauge, Maximize2, Palette, Calendar } from "lucide-react"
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
import type { MachineEntry } from "@/lib/content"

export interface MachineCardProps {
  lang: Lang
  machine: MachineEntry
  categoryName?: string
}

export function MachineCard({ lang, machine, categoryName }: MachineCardProps) {
  const { slug } = parseEntryId(machine.id)
  const m = machine.data
  const machineHref = `/${lang}/machines/${slug}`

  return (
    <Card className="group flex flex-col overflow-hidden border-border/70 bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-md">
      {/* 设备封面实拍 */}
      <a href={machineHref} className="block relative overflow-hidden bg-muted">
        <AspectRatio ratio={16 / 10}>
          <img
            src={m.cover.image}
            alt={m.cover.alt || m.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>

        {/* 顶部标签 */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {m.brand && (
            <Badge className="bg-primary/95 text-primary-foreground text-[10px] font-semibold shadow-xs">
              {m.brand}
            </Badge>
          )}
          {categoryName && (
            <Badge variant="secondary" className="backdrop-blur-md bg-background/90 text-[11px] font-medium shadow-xs">
              {categoryName}
            </Badge>
          )}
          {m.for_sale && (
            <Badge variant="outline" className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 text-[10px]">
              {lang === "zh" ? "对外销售" : "For Sale"}
            </Badge>
          )}
        </div>
      </a>

      {/* 标题与简要描述 */}
      <CardHeader className="p-4 pb-2 flex flex-col gap-1.5">
        {m.specs?.model && (
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider">
            {m.specs.model}
          </span>
        )}
        <h3 className="line-clamp-2 font-heading text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          <a href={machineHref}>{m.title}</a>
        </h3>
        {m.description && (
          <p className="line-clamp-2 text-xs text-muted-foreground leading-relaxed">
            {m.description}
          </p>
        )}
      </CardHeader>

      {/* 核心指标参数摘要 */}
      <CardContent className="p-4 pt-1 flex-1">
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/50 text-[11px]">
          {m.specs?.speed && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Gauge className="size-3.5 text-primary shrink-0" />
              <span className="truncate">{m.specs.speed}</span>
            </div>
          )}
          {m.specs?.max_size && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Maximize2 className="size-3.5 text-primary shrink-0" />
              <span className="truncate">{m.specs.max_size}</span>
            </div>
          )}
          {m.specs?.colors && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Palette className="size-3.5 text-primary shrink-0" />
              <span className="truncate">{m.specs.colors}</span>
            </div>
          )}
          {m.specs?.year && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="size-3.5 text-primary shrink-0" />
              <span className="truncate">{m.specs.year} {lang === "zh" ? "年出厂" : ""}</span>
            </div>
          )}
        </div>
      </CardContent>

      {/* 底部详情按钮 */}
      <CardFooter className="p-4 pt-0 border-t border-border/40 mt-auto flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {lang === "zh" ? "支持车间实地看机" : "On-site Visit Ready"}
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs font-semibold text-primary hover:text-primary hover:bg-primary/10 gap-1 px-2"
          render={<a href={machineHref} />}
        >
          <span>{lang === "zh" ? "技术指标" : "Specs"}</span>
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </CardFooter>
    </Card>
  )
}
