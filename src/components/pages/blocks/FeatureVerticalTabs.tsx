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
  CircleDot,
  Blend,
  Diamond,
  ChartNoAxesColumn,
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
  MessageCircleMore,
  Blocks,
  Users,
  Workflow,
  LayoutPanelTop,
  Fingerprint,
}

export interface VerticalTabItem {
  icon?: string
  title: string
  blurb: string
  panelTitle?: string
  panelDescription?: string
  image: string
  alt?: string
}

export interface FeatureVerticalTabsProps {
  title: string
  subtitle?: string
  items: VerticalTabItem[]
}

/**
 * 复刻 Shadcnblocks feature175：顶部左右分栏引言 + 线框圆角 4 列壳体（左侧 1 列竖排图标标签导轨 + 右侧 3 列图文大视窗）
 */
export function FeatureVerticalTabs({
  title,
  subtitle,
  items,
}: FeatureVerticalTabsProps) {
  const safeTabs = items.length > 0 ? items : []
  const [activeIndex, setActiveIndex] = React.useState(0)

  if (safeTabs.length === 0) return null

  const activeTab = safeTabs[activeIndex] ?? safeTabs[0]

  return (
    <section className="w-full bg-background py-20 text-foreground md:py-28 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* 顶部左右分栏引言 */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-8">
          <h2 className="flex-1 font-heading text-3xl leading-[1.15] font-semibold tracking-tight text-balance text-foreground md:text-4xl lg:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="flex-1 text-base leading-relaxed font-medium text-muted-foreground md:text-lg">
              {subtitle}
            </p>
          )}
        </div>

        {/* 圆角线框 4 列交互壳体 */}
        <div className="mt-10 grid grid-cols-1 gap-4 rounded-xl border border-border p-3 sm:p-4 md:mt-14 lg:mt-20 lg:grid-cols-4">
          {/* 左侧 1 列：竖排图标标签导轨 */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={title}
            className="flex flex-col gap-1.5 rounded-xl bg-muted p-1.5 lg:col-span-1"
          >
            {safeTabs.map((tab, idx) => {
              const isActive = idx === activeIndex
              const IconComponent =
                (tab.icon && ICON_MAP[tab.icon]) || CircleDot

              return (
                <button
                  key={`${tab.title}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full cursor-pointer flex-col items-start rounded-lg px-4 py-3.5 text-left transition-all duration-300 lg:px-5 lg:py-4 ${
                    isActive
                      ? "bg-background text-foreground shadow-md"
                      : "text-muted-foreground hover:bg-background/50 hover:text-foreground"
                  }`}
                >
                  <IconComponent
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className={`size-6 md:size-7 lg:size-8 ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  />
                  <h3 className="mt-3 text-sm font-semibold tracking-tight lg:text-base">
                    {tab.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {tab.blurb}
                  </p>
                </button>
              )
            })}
          </div>

          {/* 右侧 3 列：说明导语 + 大尺寸主视窗 */}
          <div
            role="tabpanel"
            aria-live="polite"
            className="flex flex-col overflow-hidden rounded-xl bg-background p-2 sm:p-3 lg:col-span-3"
          >
            {(activeTab.panelTitle || activeTab.panelDescription) && (
              <div className="max-w-2xl pb-5 text-sm leading-relaxed text-balance sm:text-base">
                {activeTab.panelTitle && (
                  <h4 className="inline font-semibold text-foreground">
                    {activeTab.panelTitle}{" "}
                  </h4>
                )}
                {activeTab.panelDescription && (
                  <span className="font-medium text-pretty text-muted-foreground">
                    {activeTab.panelDescription}
                  </span>
                )}
              </div>
            )}

            <div className="relative h-[320px] w-full flex-1 overflow-hidden rounded-lg bg-muted sm:h-[420px] lg:min-h-[480px]">
              {safeTabs.map((tab, idx) => {
                const isActive = idx === activeIndex
                return (
                  <img
                    key={`${tab.image}-${idx}`}
                    src={tab.image}
                    alt={tab.alt || tab.title}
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
