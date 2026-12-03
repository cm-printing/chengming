"use client"

import * as React from "react"
import { Printer } from "lucide-react"
import type { Lang } from "@/lib/meta"
import { formatLocalizedUrl } from "@/lib/nav"
import { resolveImageSrc } from "@/lib/media"
import { cleanAltText } from "@/lib/image"
import { cn } from "@/lib/utils"

export interface LogoProps {
  lang: Lang
  logo?: {
    image?: string
    alt?: string
  } | null
  siteName?: string
  variant?: "header" | "footer"
  layout?: "horizontal" | "vertical"
  className?: string
  showText?: boolean
  inverted?: boolean
  href?: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

export function Logo({
  lang,
  logo,
  siteName = "诚铭印刷",
  variant = "header",
  layout = "horizontal",
  className,
  showText = true,
  inverted = false,
  href,
  onClick,
}: LogoProps) {
  const [imageError, setImageError] = React.useState(false)
  const targetHref = href ?? formatLocalizedUrl(lang, "/")

  const rawImage = logo?.image
  const resolvedSrc = rawImage
    ? resolveImageSrc(rawImage) || rawImage
    : undefined
  const isPlaceholder = !resolvedSrc || resolvedSrc === "/placeholder.svg"
  const hasValidImage = Boolean(resolvedSrc) && !isPlaceholder && !imageError
  const isVertical = layout === "vertical"

  return (
    <a
      href={targetHref}
      onClick={onClick}
      className={cn(
        "group flex shrink-0 transition-opacity select-none hover:opacity-95",
        isVertical
          ? "flex-col items-center gap-3.5 text-center"
          : "items-center gap-2.5 xl:gap-3",
        className
      )}
    >
      {/* 无边框透明 PNG Logo (按原图比例自由展示，无外框包裹；缺失时优雅降级为矢量图标) */}
      {hasValidImage && resolvedSrc ? (
        <img
          src={resolvedSrc}
          alt={cleanAltText(logo?.alt, siteName)}
          width={variant === "header" ? 62 : 72}
          height={variant === "header" ? 48 : 56}
          loading={variant === "header" ? "eager" : "lazy"}
          fetchPriority={variant === "header" ? "high" : "low"}
          decoding="async"
          data-image-component=""
          onError={() => setImageError(true)}
          className={cn(
            "w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03]",
            variant === "header" ? "h-10 sm:h-11 lg:h-10 xl:h-12" : "h-14",
            inverted && "drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
          )}
        />
      ) : (
        <div
          className={cn(
            "flex aspect-square shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
            inverted
              ? "bg-white/15 text-white"
              : "bg-primary text-primary-foreground",
            variant === "header" ? "size-10 lg:size-11" : "size-14"
          )}
        >
          <Printer
            className={cn(variant === "header" ? "size-5.5" : "size-7")}
          />
        </div>
      )}

      {/* 品牌中英双语文字与排版 */}
      {showText && (
        <div
          className={cn(
            "flex flex-col",
            isVertical ? "items-center" : "items-start"
          )}
        >
          {variant === "header" ? (
            <span
              className={cn(
                "font-heading text-base leading-none font-bold tracking-tight whitespace-nowrap transition-colors sm:text-lg lg:text-base xl:text-xl",
                inverted
                  ? "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                  : "text-foreground"
              )}
            >
              {lang === "zh" ? "诚铭印刷" : "Chengming Print"}
            </span>
          ) : (
            <span
              className={cn(
                "font-heading text-lg leading-tight font-bold tracking-tight transition-colors",
                inverted
                  ? "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                  : "text-foreground"
              )}
            >
              {lang === "zh"
                ? "佛山市诚铭印刷有限公司"
                : "Foshan Chengming Printing Co., Ltd."}
            </span>
          )}
        </div>
      )}
    </a>
  )
}
