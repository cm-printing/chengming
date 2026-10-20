"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { PhotoProvider, PhotoView } from "react-photo-view"
import "react-photo-view/dist/react-photo-view.css"
import { Maximize2 } from "lucide-react"
import { cn } from "@/lib/utils"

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
      : [{ image: "/placeholder.svg", alt: "Product image" }]
  }, [cover, gallery])

  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)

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
                    <PhotoView src={img.image}>
                      <img
                        src={img.image}
                        alt={img.alt || cover.alt || `Product image ${idx + 1}`}
                        className="size-full cursor-zoom-in object-cover transition-transform duration-300 hover:scale-[1.02]"
                        loading={idx === 0 ? "eager" : "lazy"}
                      />
                    </PhotoView>
                  </AspectRatio>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* 左右切换箭头按钮 (仅在多图时显示，靠内定位避免溢出) */}
            {allImages.length > 1 && (
              <>
                <CarouselPrevious
                  type="button"
                  aria-label="Previous image"
                  className="top-1/2 left-3 z-10 size-9 -translate-y-1/2 cursor-pointer rounded-full border border-border/80 bg-background/80 shadow-md backdrop-blur-xs transition-opacity hover:bg-background sm:opacity-90 sm:group-hover:opacity-100"
                />
                <CarouselNext
                  type="button"
                  aria-label="Next image"
                  className="top-1/2 right-3 z-10 size-9 -translate-y-1/2 cursor-pointer rounded-full border border-border/80 bg-background/80 shadow-md backdrop-blur-xs transition-opacity hover:bg-background sm:opacity-90 sm:group-hover:opacity-100"
                />
              </>
            )}
          </Carousel>
        </div>

        {/* 2. 缩略图横向导航栏 (点击直接跳转到对应幻灯片) */}
        {allImages.length > 1 && (
          <div className="flex [scrollbar-width:none] gap-2.5 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
            {allImages.map((img, idx) => {
              const isSelected = idx === current
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollTo(idx)}
                  aria-label={`Switch to image ${idx + 1}`}
                  className={cn(
                    "relative size-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-muted transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary sm:size-20",
                    isSelected
                      ? "border-primary opacity-100 shadow-xs ring-2 ring-primary/30"
                      : "border-border/60 opacity-60 hover:border-foreground/30 hover:opacity-100"
                  )}
                >
                  <img
                    src={img.image}
                    alt={img.alt || `Thumbnail ${idx + 1}`}
                    className="size-full object-cover"
                    loading="lazy"
                  />
                </button>
              )
            })}
          </div>
        )}
      </div>
    </PhotoProvider>
  )
}
