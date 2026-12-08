"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export interface CrosshairCardItem {
  title: string
  description: string
  image: string
  alt?: string
}

export interface FeatureCrosshairCarouselProps {
  title: string
  subtitle?: string
  items: CrosshairCardItem[]
}

/**
 * 复刻 Shadcnblocks feature244：左对齐大标题 + 十字准星外延细线与四角锚点圆点卡片轮播 + 右下角圆钮切换
 */
export function FeatureCrosshairCarousel({
  title,
  subtitle,
  items,
}: FeatureCrosshairCarouselProps) {
  const safeItems = items.length > 0 ? items : []
  const count = safeItems.length

  const [visibleCount, setVisibleCount] = React.useState(3)
  const [currentIndex, setCurrentIndex] = React.useState(0)

  React.useEffect(() => {
    const updateVisible = () => {
      const w = window.innerWidth
      if (w >= 1024) {
        setVisibleCount(3)
      } else if (w >= 768) {
        setVisibleCount(2)
      } else {
        setVisibleCount(1)
      }
    }
    updateVisible()
    window.addEventListener("resize", updateVisible)
    return () => window.removeEventListener("resize", updateVisible)
  }, [])

  const maxIndex = Math.max(0, count - visibleCount)

  React.useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  const handlePrev = () => setCurrentIndex((prev) => Math.max(0, prev - 1))
  const handleNext = () =>
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))

  if (count === 0) return null

  const translatePct = (currentIndex * 100) / visibleCount

  return (
    <section className="w-full overflow-x-clip bg-background py-20 text-foreground md:py-28 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* 头部左对齐介绍 */}
        <div className="mb-14 max-w-2xl space-y-5 md:mb-16 md:space-y-6">
          <h2 className="font-heading text-4xl leading-[1.08] font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {subtitle && (
            <p className="text-base leading-relaxed tracking-tight text-muted-foreground sm:text-lg md:text-xl">
              {subtitle}
            </p>
          )}
        </div>

        {/* 横向卡片轮播轨道 */}
        <div className="relative w-full">
          <div className="overflow-hidden py-4">
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translate3d(-${translatePct}%, 0, 0)`,
              }}
            >
              {safeItems.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="w-full shrink-0 grow-0 px-3 md:w-1/2 lg:w-1/3"
                >
                  {/* 十字准星外延细线 + 四角圆点框架 */}
                  <div className="group relative h-[460px] p-4 sm:h-[490px]">
                    {/* 四条外延细线（十字标尺风格） */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 -left-2 -right-2 h-[1.5px] bg-border"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 bottom-4 -left-2 h-[1.5px] bg-border"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 -bottom-2 left-4 w-[1.5px] bg-border"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 right-4 -bottom-2 w-[1.5px] bg-border"
                    />

                    {/* 四角交汇实心锚点圆点 */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[12.5px] left-[12.5px] z-10 size-2 rounded-full bg-foreground"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[12.5px] right-[12.5px] z-10 size-2 rounded-full bg-foreground"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[12.5px] left-[12.5px] z-10 size-2 rounded-full bg-foreground"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-[12.5px] bottom-[12.5px] z-10 size-2 rounded-full bg-foreground"
                    />

                    {/* 内嵌主体卡片 */}
                    <article className="relative flex size-full flex-col items-center justify-center gap-6 rounded-lg border border-border bg-muted/70 p-6 text-center shadow-xs ring-1 ring-foreground/5 transition-colors duration-300 group-hover:bg-muted">
                      <div className="size-36 overflow-hidden rounded-lg bg-background shadow-xs sm:size-40">
                        <img
                          src={item.image}
                          alt={item.alt || item.title}
                          loading={idx < 3 ? "eager" : "lazy"}
                          decoding="async"
                          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-heading text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed tracking-tight text-muted-foreground sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 右下角圆形切换控制钮 */}
          {maxIndex > 0 && (
            <div className="mt-4 flex justify-end gap-3 pr-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex <= 0}
                aria-label="Previous feature card"
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground shadow-2xs transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
                aria-label="Next feature card"
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xs transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
