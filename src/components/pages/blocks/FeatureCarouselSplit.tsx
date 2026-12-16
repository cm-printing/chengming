"use client"

import * as React from "react"
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

export interface CarouselSlide {
  image: string
  alt?: string
  caption?: string
}

export interface FeatureBullet {
  icon?: string
  text: string
}

export interface FeatureCarouselRow {
  badge?: string
  title: string
  description?: string
  media_position?: "left" | "right"
  slides: CarouselSlide[]
  features: FeatureBullet[]
  cta_text?: string
  cta_href?: string
}

export interface FeatureCarouselSplitProps {
  title: string
  subtitle?: string
  surface?: "default" | "muted"
  rows: FeatureCarouselRow[]
}

const SWIPE_THRESHOLD_PX = 48
const TRANSITION_FALLBACK_MS = 600

function MediaCarousel({
  slides,
  rowTitle,
  compact = false,
}: {
  slides: CarouselSlide[]
  rowTitle: string
  compact?: boolean
}) {
  const safeSlides = slides.length > 0 ? slides : []
  const count = safeSlides.length
  const hasLoop = count > 1

  // 首尾各克隆一张，实现无回弹的无缝循环轨道：[最后一张克隆, ...真实图集, 第一张克隆]
  const extendedSlides = React.useMemo(() => {
    if (!hasLoop) return safeSlides
    return [safeSlides[count - 1], ...safeSlides, safeSlides[0]]
  }, [hasLoop, safeSlides, count])

  const [trackIndex, setTrackIndex] = React.useState(hasLoop ? 1 : 0)
  const [isTransitionEnabled, setIsTransitionEnabled] = React.useState(true)
  const [dragOffsetPx, setDragOffsetPx] = React.useState(0)
  const [isDragging, setIsDragging] = React.useState(false)

  const trackRef = React.useRef<HTMLDivElement | null>(null)
  const pointerStartXRef = React.useRef(0)
  const pointerStartYRef = React.useRef(0)
  const isHorizontalSwipeRef = React.useRef<boolean | null>(null)
  const activePointerIdRef = React.useRef<number | null>(null)
  const pendingTargetRef = React.useRef<number | null>(null)
  const prevCountRef = React.useRef(count)

  // 图集数量变化时重置轨道到真实首张
  React.useEffect(() => {
    if (prevCountRef.current === count) return
    prevCountRef.current = count
    pendingTargetRef.current = null
    setIsTransitionEnabled(false)
    setTrackIndex(hasLoop ? 1 : 0)
  }, [hasLoop, count])

  // 无过渡瞬移归位后，强制提交当前无过渡布局，待下一帧绘制（或 64ms 兜底）恢复过渡动画
  React.useEffect(() => {
    if (isTransitionEnabled || isDragging) return
    // 强制浏览器同步计算一次当前无过渡的 transform，确保后续恢复 transition 不会倒放
    void trackRef.current?.getBoundingClientRect()

    let restored = false
    let raf1 = 0
    let raf2 = 0
    let fallbackTimer = 0

    const restoreTransition = () => {
      if (restored) return
      restored = true
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
      window.clearTimeout(fallbackTimer)
      setIsTransitionEnabled(true)
      if (pendingTargetRef.current !== null) {
        const nextTarget = pendingTargetRef.current
        pendingTargetRef.current = null
        setTrackIndex(nextTarget)
      }
    }

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(restoreTransition)
    })
    fallbackTimer = window.setTimeout(restoreTransition, 64)

    return () => {
      restored = true
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
      window.clearTimeout(fallbackTimer)
    }
  }, [isTransitionEnabled, isDragging])

  // 兜底归位：兼容 prefers-reduced-motion 或切换标签页导致 transitionend 未触发的情况
  React.useEffect(() => {
    if (!hasLoop || isDragging) return
    if (trackIndex !== 0 && trackIndex !== count + 1) return

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    const delayMs = prefersReducedMotion ? 0 : TRANSITION_FALLBACK_MS
    const timer = window.setTimeout(() => {
      setIsTransitionEnabled(false)
      setTrackIndex((current) => {
        if (current === count + 1) return 1
        if (current === 0) return count
        return current
      })
    }, delayMs)

    return () => window.clearTimeout(timer)
  }, [hasLoop, isDragging, trackIndex, count])

  if (count === 0) return null

  const activeIndex = hasLoop
    ? (((trackIndex - 1) % count) + count) % count
    : 0
  const activeSlide = safeSlides[activeIndex] ?? safeSlides[0]

  const goNext = () => {
    if (!hasLoop) return
    if (trackIndex >= count + 1) {
      pendingTargetRef.current = 2
      setIsTransitionEnabled(false)
      setTrackIndex(1)
      return
    }
    if (!isTransitionEnabled) {
      const base = pendingTargetRef.current ?? trackIndex
      pendingTargetRef.current = Math.min(count + 1, base + 1)
      return
    }
    setTrackIndex((prev) => Math.min(count + 1, prev + 1))
  }

  const goPrev = () => {
    if (!hasLoop) return
    if (trackIndex <= 0) {
      pendingTargetRef.current = count - 1
      setIsTransitionEnabled(false)
      setTrackIndex(count)
      return
    }
    if (!isTransitionEnabled) {
      const base = pendingTargetRef.current ?? trackIndex
      pendingTargetRef.current = Math.max(0, base - 1)
      return
    }
    setTrackIndex((prev) => Math.max(0, prev - 1))
  }

  const goToSlide = (dotIdx: number) => {
    if (!hasLoop) return
    const targetTrackIndex = dotIdx + 1
    if (trackIndex === count + 1) {
      pendingTargetRef.current =
        targetTrackIndex === 1 ? null : targetTrackIndex
      setIsTransitionEnabled(false)
      setTrackIndex(1)
      return
    }
    if (trackIndex === 0) {
      pendingTargetRef.current =
        targetTrackIndex === count ? null : targetTrackIndex
      setIsTransitionEnabled(false)
      setTrackIndex(count)
      return
    }
    if (!isTransitionEnabled) {
      pendingTargetRef.current = targetTrackIndex
      return
    }
    setTrackIndex(targetTrackIndex)
  }

  const handleTrackTransitionEnd = (
    e: React.TransitionEvent<HTMLDivElement>
  ) => {
    if (!hasLoop) return
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return

    if (trackIndex === count + 1) {
      setIsTransitionEnabled(false)
      setTrackIndex(1)
    } else if (trackIndex === 0) {
      setIsTransitionEnabled(false)
      setTrackIndex(count)
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasLoop) return
    if (e.pointerType === "mouse" && e.button !== 0) return
    const target = e.target as HTMLElement | null
    if (target?.closest("button, a")) return

    // 若拖拽起始时停在克隆位，趁 isDragging=true（transition-none）无感归位到真实对应位
    pendingTargetRef.current = null
    if (trackIndex === count + 1) {
      setTrackIndex(1)
    } else if (trackIndex === 0) {
      setTrackIndex(count)
    }

    activePointerIdRef.current = e.pointerId
    pointerStartXRef.current = e.clientX
    pointerStartYRef.current = e.clientY
    isHorizontalSwipeRef.current = null
    setDragOffsetPx(0)
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId) return
    const dx = e.clientX - pointerStartXRef.current
    const dy = e.clientY - pointerStartYRef.current

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      isHorizontalSwipeRef.current = Math.abs(dx) >= Math.abs(dy)
    }

    if (!isHorizontalSwipeRef.current) return
    setDragOffsetPx(dx)
  }

  const finishSwipe = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }

    if (isHorizontalSwipeRef.current) {
      if (dragOffsetPx <= -SWIPE_THRESHOLD_PX) {
        goNext()
      } else if (dragOffsetPx >= SWIPE_THRESHOLD_PX) {
        goPrev()
      }
    }

    activePointerIdRef.current = null
    isHorizontalSwipeRef.current = null
    setIsDragging(false)
    setDragOffsetPx(0)
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={rowTitle}
      tabIndex={0}
      onKeyDown={(e) => {
        if (!hasLoop) return
        if (e.key === "ArrowLeft") {
          e.preventDefault()
          goPrev()
        } else if (e.key === "ArrowRight") {
          e.preventDefault()
          goNext()
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishSwipe}
      onPointerCancel={finishSwipe}
      className={`group relative w-full touch-pan-y select-none overflow-hidden rounded-2xl border border-border/60 bg-muted/80 outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        hasLoop ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
      } ${
        compact ? "aspect-[16/10]" : "aspect-[16/10] lg:h-full lg:min-h-[460px]"
      }`}
    >
      {/* 横向无缝循环滑动轨道：支持首尾循环过渡、鼠标拖拽与触屏左右滑动 */}
      <div
        ref={trackRef}
        onTransitionEnd={handleTrackTransitionEnd}
        className={`flex size-full ${
          isDragging || !isTransitionEnabled
            ? "transition-none"
            : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        }`}
        style={{
          transform: `translate3d(calc(-${trackIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
        }}
      >
        {extendedSlides.map((slide, idx) => {
          const isClone =
            hasLoop && (idx === 0 || idx === extendedSlides.length - 1)
          const isBoundaryOrFirst =
            !hasLoop ||
            idx <= 1 ||
            idx >= extendedSlides.length - 2
          return (
            <div
              key={`${slide.image}-${idx}`}
              aria-hidden={idx !== trackIndex}
              className="relative size-full shrink-0 basis-full"
            >
              <img
                src={slide.image}
                alt={isClone ? "" : slide.alt || slide.caption || rowTitle}
                draggable={false}
                loading={isBoundaryOrFirst ? "eager" : "lazy"}
                decoding="async"
                className="pointer-events-none size-full object-cover"
              />
            </div>
          )
        })}
      </div>

      {/* 居中悬浮左右切换按钮（严格遵循防抖跳规范：top-1/2 -translate-y-1/2 位于外层 div，内层 button 仅做 scale） */}
      {hasLoop && (
        <>
          <div className="absolute top-1/2 left-3.5 z-20 -translate-y-1/2 opacity-90 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            <button
              type="button"
              onClick={goPrev}
              aria-label={`上一张：${rowTitle}`}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-transform hover:bg-background active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="absolute top-1/2 right-3.5 z-20 -translate-y-1/2 opacity-90 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            <button
              type="button"
              onClick={goNext}
              aria-label={`下一张：${rowTitle}`}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-transform hover:bg-background active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </>
      )}

      {/* 底部图注与分页指示器 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 pt-16 text-white sm:p-6">
        <div className="min-w-0" aria-live="polite">
          {activeSlide.caption && (
            <p className="line-clamp-2 text-sm font-medium text-white/95 sm:text-base">
              {activeSlide.caption}
            </p>
          )}
        </div>

        {hasLoop && (
          <div className="pointer-events-auto flex shrink-0 items-center gap-3">
            <div className="flex items-center gap-1.5">
              {safeSlides.map((_, dotIdx) => {
                const isDotActive = dotIdx === activeIndex
                return (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => goToSlide(dotIdx)}
                    aria-label={`切换至第 ${dotIdx + 1} 张图片`}
                    aria-current={isDotActive ? "true" : undefined}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      isDotActive
                        ? "w-6 bg-white"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                )
              })}
            </div>
            <span className="font-mono text-xs tabular-nums text-white/85">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * 复刻并升级 CalmUI Features 03：
 * 全宽大气双排左右交替装备展示（大画幅支持左右滑动轮播图 + 结构化工艺卡片与全宽按钮）
 */
export function FeatureCarouselSplit({
  title,
  subtitle,
  surface = "default",
  rows,
}: FeatureCarouselSplitProps) {
  const safeRows = Array.isArray(rows) ? rows : []
  if (safeRows.length === 0) return null

  const sectionBg =
    surface === "muted"
      ? "border-y border-border/50 bg-muted/65"
      : "bg-background"
  const cardSurface =
    surface === "muted"
      ? "bg-background border border-border/70"
      : "bg-muted/80 border border-border/50"

  return (
    <section className={`w-full py-20 text-foreground md:py-28 ${sectionBg}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl leading-[1.16] font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            {title}
            {subtitle && (
              <>
                <br />
                <span className="mt-1 inline-block text-muted-foreground/85">
                  {subtitle}
                </span>
              </>
            )}
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:mt-12 lg:gap-8">
          {safeRows.map((row, rowIdx) => {
            // 默认自动左右交替：偶数行轮播在左、奇数行轮播在右，亦支持 CMS 显式指定
            const resolvedPosition =
              row.media_position ?? (rowIdx % 2 === 1 ? "right" : "left")
            const mediaOnRight = resolvedPosition === "right"

            const mediaNode = (
              <div
                className={`hidden md:block md:col-span-7 lg:col-span-8 ${
                  mediaOnRight ? "md:order-2" : "md:order-1"
                }`}
              >
                <MediaCarousel slides={row.slides} rowTitle={row.title} />
              </div>
            )

            const cardNode = (
              <div
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-8 md:col-span-5 lg:col-span-4 ${cardSurface} ${
                  mediaOnRight ? "md:order-1" : "md:order-2"
                }`}
              >
                <div>
                  {/* 移动端内联轮播图 */}
                  <div className="mb-6 md:hidden">
                    <MediaCarousel
                      slides={row.slides}
                      rowTitle={row.title}
                      compact
                    />
                  </div>

                  {row.badge && (
                    <span className="inline-flex items-center rounded-full border border-border/70 bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                      {row.badge}
                    </span>
                  )}

                  <h3 className="mt-3 font-heading text-2xl font-medium tracking-[-0.01em] text-foreground">
                    {row.title}
                  </h3>

                  {row.description && (
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {row.description}
                    </p>
                  )}

                  {row.features.length > 0 && (
                    <ul className="mt-6 divide-y divide-border/70 border-t border-border/70">
                      {row.features.map((feat, fIdx) => (
                        <li key={fIdx} className="py-4 last:pb-0">
                          <p className="text-sm leading-relaxed text-foreground/85 sm:text-base">
                            {feat.text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {row.cta_text && row.cta_href && (
                  <a
                    href={row.cta_href}
                    className="mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 text-sm font-medium text-foreground shadow-2xs transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span>{row.cta_text}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )

            return (
              <div
                key={`${row.title}-${rowIdx}`}
                className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch"
              >
                {mediaNode}
                {cardNode}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
