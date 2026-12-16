"use client"

import * as React from "react"
import { ArrowUpRight, Minus, Plus } from "lucide-react"

export interface FeatureAccordionItem {
  title: string
  description: string
  highlights?: string[]
  image: string
  caption?: string
  alt?: string
}

export interface FeatureAccordionImageProps {
  title: string
  description?: string
  ctaText?: string
  ctaHref?: string
  surface?: "default" | "muted"
  items: FeatureAccordionItem[]
}

/**
 * 复刻 Shadcnblocks feature426：左侧编号手风琴（01–04 + 要点 + 底部 CTA）同步右侧 4:5 交叉淡入展示大图
 */
export function FeatureAccordionImage({
  title,
  description,
  ctaText,
  ctaHref,
  surface = "default",
  items,
}: FeatureAccordionImageProps) {
  const safeItems = items.length > 0 ? items : []
  const [activeIndex, setActiveIndex] = React.useState(0)

  if (safeItems.length === 0) return null

  const activeItem = safeItems[activeIndex] ?? safeItems[0]
  const totalPadded = String(safeItems.length).padStart(2, "0")
  const currentPadded = String(activeIndex + 1).padStart(2, "0")

  const sectionBg =
    surface === "muted"
      ? "border-y border-border/50 bg-muted/65"
      : "bg-background"

  return (
    <section
      className={`w-full py-16 text-foreground md:py-24 lg:py-28 ${sectionBg}`}
    >
      <div className="container mx-auto grid grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* 左侧：标题简介 + 编号手风琴 + 底部链接 */}
        <div className="flex flex-col">
          <div>
            <h2 className="font-heading text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-foreground sm:text-4xl md:text-5xl">
              {title}
            </h2>
            {description && (
              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
                {description}
              </p>
            )}
          </div>

          <div className="mt-10 border-t border-border lg:mt-auto lg:pt-12">
            {safeItems.map((item, idx) => {
              const isOpen = idx === activeIndex
              const numLabel = String(idx + 1).padStart(2, "0")

              return (
                <div key={`${item.title}-${idx}`} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(idx)}
                    className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left"
                  >
                    <span
                      className={`w-6 shrink-0 font-mono text-xs tabular-nums transition-colors ${
                        isOpen ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {numLabel}
                    </span>

                    <span
                      className={`flex-1 font-heading text-lg font-medium tracking-tight transition-colors md:text-xl ${
                        isOpen
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {item.title}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground group-hover:border-foreground group-hover:text-foreground"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="size-3.5" />
                      ) : (
                        <Plus className="size-3.5" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-5 pl-10">
                        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                          {item.description}
                        </p>

                        {item.highlights && item.highlights.length > 0 && (
                          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                            {item.highlights.map((hl, hlIdx) => (
                              <li
                                key={`${hl}-${hlIdx}`}
                                className="inline-flex items-center gap-2 text-xs font-medium text-foreground/90 sm:text-sm"
                              >
                                <span
                                  aria-hidden="true"
                                  className="size-1.5 shrink-0 rounded-full bg-foreground"
                                />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* 移动端内联配图 */}
                        <div className="mt-5 overflow-hidden rounded-xl bg-muted aspect-[4/3] lg:hidden">
                          <img
                            src={item.image}
                            alt={item.alt || item.title}
                            loading="lazy"
                            decoding="async"
                            className="size-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {ctaText && ctaHref && (
            <a
              href={ctaHref}
              className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-foreground underline-offset-4 transition-opacity hover:underline"
            >
              <span>{ctaText}</span>
              <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>

        {/* 右侧：桌面端 4:5 高挑交叉淡入图框 + 底部暗幕图注与序号（sticky 跟随 7 项手风琴） */}
        <div className="relative hidden aspect-[4/5] w-full overflow-hidden rounded-3xl bg-muted lg:sticky lg:top-28 lg:block lg:self-start">
          {safeItems.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <img
                key={`${item.image}-${idx}`}
                src={item.image}
                alt={item.alt || item.title}
                aria-hidden={!isActive}
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-out ${
                  isActive
                    ? "z-10 scale-100 opacity-100"
                    : "pointer-events-none z-0 scale-[1.03] opacity-0"
                }`}
              />
            )
          })}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 pt-20 text-white">
            <p className="text-sm font-medium text-white/95" aria-live="polite">
              {activeItem.caption || activeItem.title}
            </p>
            <span className="shrink-0 font-mono text-xs tabular-nums text-white/80">
              {currentPadded} / {totalPadded}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
