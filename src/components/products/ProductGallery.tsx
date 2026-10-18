"use client"

import * as React from "react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { cn } from "cn"

export interface GalleryItem {
  image: string
  alt?: string
}

export interface ProductGalleryProps {
  cover: GalleryItem
  gallery: GalleryItem[]
}

export function ProductGallery({ cover, gallery }: ProductGalleryProps) {
  // 合并封面与画廊
  const allImages = React.useMemo(() => {
    const list = [cover]
    for (const item of gallery) {
      if (item.image && item.image !== cover.image) {
        list.push(item)
      }
    }
    return list
  }, [cover, gallery])

  const [activeIndex, setActiveIndex] = React.useState(0)
  const currentImage = allImages[activeIndex] || cover

  return (
    <div className="flex flex-col gap-4">
      {/* 1. 主大图高保真预览 */}
      <div className="overflow-hidden rounded-xl border border-border/80 bg-muted shadow-xs">
        <AspectRatio ratio={4 / 3}>
          <img
            src={currentImage.image}
            alt={currentImage.alt || cover.alt || "Product image"}
            className="size-full object-cover transition-all duration-300"
          />
        </AspectRatio>
      </div>

      {/* 2. 缩略图横向切换栏 */}
      {allImages.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
          {allImages.map((img, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1}`}
                className={cn(
                  "relative size-16 sm:size-20 shrink-0 overflow-hidden rounded-lg border-2 bg-muted transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isSelected
                    ? "border-primary shadow-xs ring-1 ring-primary/40"
                    : "border-border/60 opacity-70 hover:opacity-100 hover:border-foreground/30"
                )}
              >
                <img
                  src={img.image}
                  alt={img.alt || `Thumbnail ${idx + 1}`}
                  className="size-full object-cover"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
