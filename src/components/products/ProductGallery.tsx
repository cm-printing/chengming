"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { PhotoProvider, PhotoView } from "react-photo-view"
import "react-photo-view/dist/react-photo-view.css"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { resolveImageSrc } from "@/lib/media"
import { cleanAltText } from "@/lib/image"

export interface GalleryItem {
  image: string
  alt?: string
}

export interface ProductGalleryProps {
  cover: GalleryItem
  gallery?: GalleryItem[]
}

export function ProductGallery({ cover, gallery = [] }: ProductGalleryProps) {
  // 合并封面与画廊去重
  const allImages = React.useMemo(() => {
    const list: GalleryItem[] = []
    if (cover?.image) {
      list.push(cover)
    }
    if (Array.isArray(gallery)) {
      for (const item of gallery) {
        if (
          item?.image &&
          !list.some((existing) => existing.image === item.image)
        ) {
          list.push(item)
        }
      }
    }
    return list.length > 0
      ? list
      : [{ image: "/placeholder.svg", alt: "Chengming Print Sample" }]
  }, [cover, gallery])

  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)

  // 缩略图容器与按键 ref 引用 (实现自动跟随与居中)
  const thumbContainerRef = React.useRef<HTMLDivElement>(null)
  const thumbRefs = React.useRef<(HTMLButtonElement | null)[]>([])

  // 缩略图左右溢出滚动状态
  const [canScrollLeft, setCanScrollLeft] = React.useState(false)
  const [canScrollRight, setCanScrollRight] = React.useState(false)

  const updateScrollState = React.useCallback(() => {
    const el = thumbContainerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 6)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 6)
  }, [])

  // 监听缩略图容器滚动与窗口大小调整
  React.useEffect(() => {
    const el = thumbContainerRef.current
    if (!el) return

    updateScrollState()
    el.addEventListener("scroll", updateScrollState, { passive: true })
    window.addEventListener("resize", updateScrollState)

    return () => {
      el.removeEventListener("scroll", updateScrollState)
      window.removeEventListener("resize", updateScrollState)
    }
  }, [allImages.length, updateScrollState])

  // 支持在缩略图区域使用垂直滚轮平滑进行横向滚动
  React.useEffect(() => {
    const el = thumbContainerRef.current
    if (!el) return

    const handleWheel = (e: WheelEvent) => {
      if (el.scrollWidth > el.clientWidth && e.deltaY !== 0) {
        e.preventDefault()
        el.scrollBy({
          left: e.deltaY,
          behavior: "smooth",
        })
      }
    }

    el.addEventListener("wheel", handleWheel, { passive: false })
    return () => {
      el.removeEventListener("wheel", handleWheel)
    }
  }, [])

  // 核心特性：当主轮播索引改变时，自动居中当前激活的缩略图到可视窗口中
  React.useEffect(() => {
    const container = thumbContainerRef.current
    const activeThumb = thumbRefs.current[current]
    if (container && activeThumb) {
      const containerWidth = container.offsetWidth
      const thumbLeft = activeThumb.offsetLeft
      const thumbWidth = activeThumb.offsetWidth
      const targetScrollLeft = thumbLeft - containerWidth / 2 + thumbWidth / 2

      container.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: "smooth",
      })
    }
  }, [current])

  // 当轮播滑动或选中项改变时同步当前索引
  React.useEffect(() => {
    if (!api) return

    setCurrent(api.selectedScrollSnap())

    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap())
    }

    api.on("select", handleSelect)
    api.on("reInit", handleSelect)

    return () => {
      api.off("select", handleSelect)
    }
  }, [api])

  const scrollTo = (index: number) => {
    api?.scrollTo(index)
  }

  const scrollThumbs = (direction: "left" | "right") => {
    const el = thumbContainerRef.current
    if (!el) return
    const offset = direction === "left" ? -180 : 180
    el.scrollBy({ left: offset, behavior: "smooth" })
  }

  return (
    <PhotoProvider maskOpacity={0.88} bannerVisible={false} speed={() => 260}>
      <div className="flex w-full flex-col gap-3.5 sm:gap-4">
        {/* 1. 主轮播画廊区 (Shadcn Carousel + react-photo-view 灯箱放大) */}
        <div className="group relative overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-xs">
          <Carousel
            setApi={setApi}
            opts={{
              loop: allImages.length > 1,
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent className="ml-0">
              {allImages.map((img, idx) => (
                <CarouselItem key={idx} className="pl-0">
                  <AspectRatio ratio={4 / 3} className="bg-muted">
                    <PhotoView src={resolveImageSrc(img.image) || "/placeholder.svg"}>
                      <img
                        src={resolveImageSrc(img.image) || "/placeholder.svg"}
                        alt={cleanAltText(
                          img.alt || cover.alt,
                          `Product detail view ${idx + 1}`
                        )}
                        className="size-full cursor-zoom-in object-cover transition-transform duration-300 hover:scale-[1.02]"
                        width={960}
                        height={720}
                        decoding="async"
                        loading={idx === 0 ? "eager" : "lazy"}
                        fetchPriority={idx === 0 ? "high" : "low"}
                        data-image-component=""
                      />
                    </PhotoView>
                  </AspectRatio>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* 左右切换箭头按钮 (仅在多图且 hover 时浮现，绝对居中且点击不偏移) */}
          {allImages.length > 1 && (
            <>
              <div className="pointer-events-none absolute top-1/2 left-3.5 z-20 -translate-y-1/2 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    api?.scrollPrev()
                  }}
                  aria-label="Previous slide"
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/90 text-foreground shadow-lg backdrop-blur-md transition-all hover:bg-background active:scale-90"
                >
                  <ChevronLeft className="size-5" />
                </button>
              </div>

              <div className="pointer-events-none absolute top-1/2 right-3.5 z-20 -translate-y-1/2 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    api?.scrollNext()
                  }}
                  aria-label="Next slide"
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/90 text-foreground shadow-lg backdrop-blur-md transition-all hover:bg-background active:scale-90"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* 2. 缩略图横向导航栏 (支持多图自动跟随居中、左右渐变步进翻页与平滑横向滚轮) */}
        {allImages.length > 1 && (
          <div className="relative group/thumbs w-full">
            {/* 左侧平滑步进按钮 */}
            {canScrollLeft && (
              <div className="absolute left-1 top-1/2 z-10 -translate-y-1/2">
                <button
                  type="button"
                  onClick={() => scrollThumbs("left")}
                  aria-label="Scroll thumbnails left"
                  className="flex size-7.5 cursor-pointer items-center justify-center rounded-full border border-border/90 bg-background/95 text-foreground shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-background active:scale-95"
                >
                  <ChevronLeft className="size-4" />
                </button>
              </div>
            )}

            {/* 缩略图横向滚动轨道 */}
            <div
              ref={thumbContainerRef}
              className="flex gap-2.5 overflow-x-auto pb-1.5 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-1"
            >
              {allImages.map((img, idx) => {
                const isSelected = idx === current
                return (
                  <button
                    key={idx}
                    ref={(el) => {
                      thumbRefs.current[idx] = el
                    }}
                    type="button"
                    onClick={() => scrollTo(idx)}
                    aria-label={`Switch to slide ${idx + 1}`}
                    aria-current={isSelected ? "true" : undefined}
                    className={cn(
                      "relative size-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-muted transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary sm:size-20",
                      isSelected
                        ? "border-primary opacity-100 shadow-xs ring-2 ring-primary/30"
                        : "border-border/60 opacity-60 hover:border-foreground/30 hover:opacity-100"
                    )}
                  >
                    <img
                      src={resolveImageSrc(img.image) || "/placeholder.svg"}
                      alt={cleanAltText(img.alt, `Thumbnail ${idx + 1}`)}
                      width={80}
                      height={80}
                      decoding="async"
                      className="size-full object-cover"
                      loading="lazy"
                      data-image-component=""
                    />
                  </button>
                )
              })}
            </div>

            {/* 右侧平滑步进按钮 */}
            {canScrollRight && (
              <div className="absolute right-1 top-1/2 z-10 -translate-y-1/2">
                <button
                  type="button"
                  onClick={() => scrollThumbs("right")}
                  aria-label="Scroll thumbnails right"
                  className="flex size-7.5 cursor-pointer items-center justify-center rounded-full border border-border/90 bg-background/95 text-foreground shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-background active:scale-95"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </PhotoProvider>
  )
}
