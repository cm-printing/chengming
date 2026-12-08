"use client"

import * as React from "react"
import {
  Award,
  Blend,
  Blocks,
  BookOpen,
  ChartNoAxesColumn,
  CheckCircle2,
  CircleDot,
  Clock,
  Cpu,
  Diamond,
  Fingerprint,
  Layers,
  LayoutPanelTop,
  MessageCircleMore,
  Palette,
  Printer,
  ShieldCheck,
  Sliders,
  Sparkles,
  Truck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react"

const ICON_MAP: Record<string, LucideIcon> = {
  Printer,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
  Palette,
  BookOpen,
  Cpu,
  CheckCircle2,
  Clock,
  Award,
  Sliders,
  CircleDot,
  Blend,
  Diamond,
  ChartNoAxesColumn,
  MessageCircleMore,
  Blocks,
  Users,
  Workflow,
  LayoutPanelTop,
  Fingerprint,
}

export interface IconTabItem {
  label: string
  icon?: string
  image: string
  alt?: string
  caption?: string
}

export interface FeatureIconTabsProps {
  title?: string
  subtitle?: string
  tabs: IconTabItem[]
}

/**
 * 复刻 Shadcnblocks feature52：最多 6 枚横向图标标签页（bg-muted -> 激活 bg-background + border-primary）+ 16:9 宽幅预览大图
 */
export function FeatureIconTabs({
  title,
  subtitle,
  tabs,
}: FeatureIconTabsProps) {
  const safeTabs = tabs.length > 0 ? tabs.slice(0, 6) : []
  const [activeIndex, setActiveIndex] = React.useState(0)

  if (safeTabs.length === 0) return null

  const activeTab = safeTabs[activeIndex] ?? safeTabs[0]

  return (
    <section className="w-full bg-background py-20 text-foreground md:py-28 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mb-10 max-w-3xl md:mb-12">
            {title && (
              <h2 className="font-heading text-3xl leading-[1.12] font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-col gap-3">
          {/* 顶部最多 6 枚横向等宽图标标签 */}
          <div
            role="tablist"
            aria-label={title || "Feature tabs"}
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:w-full lg:flex-row lg:justify-between"
          >
            {safeTabs.map((tab, idx) => {
              const isActive = idx === activeIndex
              const IconComponent =
                (tab.icon && ICON_MAP[tab.icon]) || Layers

              return (
                <button
                  key={`${tab.label}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex flex-1 cursor-pointer flex-col items-center justify-center gap-3 rounded-md border px-3 py-4 text-center transition-all duration-200 lg:gap-4 lg:px-4 lg:py-6 ${
                    isActive
                      ? "border-primary bg-background text-foreground shadow-xs"
                      : "border-border bg-muted text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  <IconComponent
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={`size-6 lg:size-8 ${
                      isActive ? "text-primary" : "text-primary/80"
                    }`}
                  />
                  <span className="text-sm font-semibold leading-snug lg:text-base">
                    {tab.label}
                  </span>
                </button>
              )
            })}
          </div>

          {/* 16:9 宽幅预览视窗（叠层平滑淡入切换） */}
          <div
            role="tabpanel"
            aria-live="polite"
            className="relative aspect-video w-full overflow-hidden rounded-md border border-border/60 bg-muted"
          >
            {safeTabs.map((tab, idx) => {
              const isActive = idx === activeIndex
              return (
                <img
                  key={`${tab.image}-${idx}`}
                  src={tab.image}
                  alt={tab.alt || tab.label}
                  aria-hidden={!isActive}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out ${
                    isActive
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  }`}
                />
              )
            })}

            {activeTab.caption && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 pt-16 text-white sm:p-6">
                <p className="text-sm font-medium text-white/95 sm:text-base">
                  {activeTab.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
