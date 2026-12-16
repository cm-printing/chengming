"use client"

import * as React from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export interface PickerWheelItem {
  title: string
  meta?: string
  detail?: string
  image: string
  alt?: string
}

export interface CoverflowPickerWheelProps {
  title: string
  description?: string
  surface?: "default" | "muted"
  items: PickerWheelItem[]
}

const DRUM_RADIUS_PX = 160
const STEP_ANGLE_DEG = 14
const DRAG_PX_PER_STEP = 38
const VISIBLE_OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4]

function mod(n: number, m: number): number {
  return ((n % m) + m) % m
}

/**
 * 复刻 Shadcnblocks coverflow36：
 * 宽幅容器 + 左侧 3D 圆柱滚轮选择器（Z 轴深度补偿确保激活项 1:1 比例零裁切）+ 右侧 4:5 交叉淡入画幅
 */
export function CoverflowPickerWheel({
  title,
  description,
  surface = "default",
  items,
}: CoverflowPickerWheelProps) {
  const safeItems = items.length > 0 ? items : []
  const count = safeItems.length

  const [position, setPosition] = React.useState(0)
  const [isDragging, setIsDragging] = React.useState(false)

  const dragStartYRef = React.useRef(0)
  const dragStartPosRef = React.useRef(0)
  const movedRef = React.useRef(false)

  const activeIndex = count > 0 ? mod(Math.round(position), count) : 0
  const baseSlot = Math.round(position)

  const stepBy = React.useCallback((delta: number) => {
    setPosition((prev) => Math.round(prev) + delta)
  }, [])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragStartYRef.current = e.clientY
    dragStartPosRef.current = position
    movedRef.current = false
    setIsDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const dy = e.clientY - dragStartYRef.current
    if (Math.abs(dy) > 4) {
      movedRef.current = true
    }
    setPosition(dragStartPosRef.current - dy / DRAG_PX_PER_STEP)
  }

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setIsDragging(false)
    setPosition((prev) => Math.round(prev))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      stepBy(1)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      stepBy(-1)
    } else if (e.key === "Home") {
      e.preventDefault()
      setPosition(0)
    } else if (e.key === "End" && count > 0) {
      e.preventDefault()
      setPosition(count - 1)
    }
  }

  if (count === 0) return null

  const activeItem = safeItems[activeIndex] ?? safeItems[0]
  const currentPadded = String(activeIndex + 1).padStart(2, "0")
  const totalPadded = String(count).padStart(2, "0")

  const sectionBg =
    surface === "muted"
      ? "border-y border-border/50 bg-muted/65"
      : "bg-background"

  return (
    <section className={`w-full py-20 text-foreground md:py-28 ${sectionBg}`}>
      <div className="container mx-auto grid grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(360px,460px)_1fr] lg:items-stretch lg:gap-x-12 lg:px-8 xl:gap-x-16">
        {/* 左侧：上下边缘与右侧摄影主视窗严格对齐（顶部标题对齐图顶，底部页码与步进按钮对齐图底） */}
        <div className="flex min-w-0 flex-col justify-between gap-6">
          <div>
            <h2 className="font-heading text-3xl leading-[1.12] font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {title}
            </h2>
            {description && (
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
          </div>

          <div className="mt-auto flex min-w-0 flex-col gap-3">
            <div
              role="listbox"
              tabIndex={0}
              aria-label={title}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
              className={`relative h-64 w-full touch-none select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring/50 lg:h-[288px] ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              {/* 居中静态高亮胶囊 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 z-0 h-12 -translate-y-1/2 rounded-xl border border-border bg-muted/65"
              />

              {/* 3D 圆柱转鼓视口（带上下渐隐遮罩；内层 translateZ(-R) 补偿透视放大，彻底消除左右文字裁切） */}
              <div
                className="relative z-10 size-full [mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%,#000_80%,transparent_100%)]"
                style={{ perspective: "900px" }}
              >
                <div
                  className="relative size-full"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `translateZ(${-DRUM_RADIUS_PX}px)`,
                  }}
                >
                  {VISIBLE_OFFSETS.map((rel) => {
                    const slot = baseSlot + rel
                    const itemIdx = mod(slot, count)
                    const item = safeItems[itemIdx]
                    const dist = slot - position
                    const absDist = Math.abs(dist)
                    const rotateX = -dist * STEP_ANGLE_DEG
                    const isCenter = absDist < 0.45
                    const opacity = Math.max(0.18, 1 - absDist * 0.22)
                    const numLabel = String(itemIdx + 1).padStart(2, "0")

                    return (
                      <button
                        key={`slot-${slot}`}
                        type="button"
                        role="option"
                        aria-selected={isCenter}
                        onClick={() => {
                          if (movedRef.current) return
                          setPosition(slot)
                        }}
                        style={{
                          transform: `translateY(-50%) rotateX(${rotateX.toFixed(2)}deg) translateZ(${DRUM_RADIUS_PX}px)`,
                          opacity: Number(opacity.toFixed(3)),
                          backfaceVisibility: "hidden",
                          transition: isDragging
                            ? "none"
                            : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease-out",
                        }}
                        className="absolute inset-x-0 top-1/2 flex h-12 cursor-pointer items-center gap-3 px-4 text-left"
                      >
                        <span
                          className={`w-6 shrink-0 font-mono text-xs tabular-nums ${
                            isCenter ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {numLabel}
                        </span>
                        <span
                          className={`min-w-0 flex-1 truncate font-heading text-lg font-medium tracking-tight md:text-xl ${
                            isCenter ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {item.title}
                        </span>
                        {item.meta && (
                          <span
                            className={`hidden shrink-0 whitespace-nowrap text-xs sm:inline md:text-sm ${
                              isCenter
                                ? "text-foreground/80"
                                : "text-muted-foreground"
                            }`}
                          >
                            {item.meta}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* 辅助微调按钮，对齐右侧图片下边缘 */}
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-mono tabular-nums">
                {currentPadded} / {totalPadded}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepBy(-1)}
                  aria-label="Previous item"
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronUp className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepBy(1)}
                  aria-label="Next item"
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronDown className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：交叉淡入摄影主视窗 */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-muted lg:aspect-[5/4] lg:min-h-[480px]">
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
            <div className="min-w-0" aria-live="polite">
              <p className="truncate font-heading text-lg font-medium text-white">
                {activeItem.title}
              </p>
              {(activeItem.detail || activeItem.meta) && (
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                  {activeItem.detail || activeItem.meta}
                </p>
              )}
            </div>
            <span className="shrink-0 font-mono text-xs tabular-nums text-white/80">
              {currentPadded} / {totalPadded}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
