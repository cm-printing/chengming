"use client"

import * as React from "react"
import { Plus } from "lucide-react"

export interface GalleryAccordionItem {
  title: string
  meta?: string
  image: string
  alt?: string
  caption?: string
}

export interface GalleryTitleAccordionProps {
  eyebrow?: string
  title: string
  surface?: "default" | "muted"
  items: GalleryAccordionItem[]
}

/**
 * 复刻并定制 Shadcnblocks gallery22：
 * 桌面端左右分栏（左侧竖排标题脊柱 sticky + 右侧 21:9 宽幅索引风琴栏），移动端自动回退为上下排布
 */
export function GalleryTitleAccordion({
  eyebrow,
  title,
  surface = "default",
  items,
}: GalleryTitleAccordionProps) {
  const safeItems = items.length > 0 ? items : []
  const [activeIndex, setActiveIndex] = React.useState<number | null>(0)

  if (safeItems.length === 0) return null

  const sectionBg =
    surface === "muted"
      ? "border-y border-border/50 bg-muted/65"
      : "bg-background"

  return (
    <section className={`w-full py-20 text-foreground md:py-28 ${sectionBg}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[auto_1fr] lg:gap-16 xl:gap-24">
          {/* 左侧：竖排标题脊柱（桌面端 vertical-rl 竖排并粘性跟随，移动端横排） */}
          <div className="flex flex-col gap-3 lg:sticky lg:top-28 lg:flex-row lg:items-start lg:gap-6 lg:border-r lg:border-border/70 lg:pr-14 xl:pr-20">
            {eyebrow && (
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-muted-foreground lg:[writing-mode:vertical-rl]">
                {eyebrow}
              </p>
            )}
            <h2 className="font-heading text-4xl leading-tight font-bold tracking-tight text-foreground md:text-5xl lg:max-h-[960px] lg:text-[2.75rem] lg:leading-[1.18] lg:tracking-[0.06em] lg:[writing-mode:vertical-rl] xl:text-[3.25rem]">
              {title}
            </h2>
          </div>

          {/* 右侧：索引手风琴宽幅画廊 */}
          <div className="min-w-0 w-full border-t border-border">
            {safeItems.map((item, idx) => {
              const isOpen = activeIndex === idx
              const numLabel = String(idx + 1).padStart(2, "0")

              return (
                <div
                  key={`${item.title}-${idx}`}
                  className="border-b border-border"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(isOpen ? null : idx)}
                    className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left md:gap-8 md:py-6"
                  >
                    <span className="w-8 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                      {numLabel}
                    </span>

                    <span
                      className={`min-w-0 flex-1 font-heading text-2xl font-medium tracking-tight transition-colors md:text-3xl xl:text-4xl ${
                        isOpen
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {item.title}
                    </span>

                    {item.meta && (
                      <span className="hidden shrink-0 text-sm text-muted-foreground sm:block">
                        {item.meta}
                      </span>
                    )}

                    <Plus
                      aria-hidden="true"
                      className={`size-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "rotate-45 text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-1 pb-6 md:pb-8">
                        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl bg-muted">
                          <img
                            src={item.image}
                            alt={item.alt || item.title}
                            loading={idx === 0 ? "eager" : "lazy"}
                            decoding="async"
                            className={`absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isOpen ? "scale-100" : "scale-105"
                            }`}
                          />
                        </div>
                        {(item.caption || item.meta) && (
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground sm:text-sm">
                            {item.caption && <span>{item.caption}</span>}
                            {item.meta && (
                              <span className="sm:hidden">{item.meta}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
