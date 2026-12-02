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
        "group flex transition-opacity select-none hover:opacity-90",
        isVertical
          ? "flex-col items-center gap-3 text-center"
          : "items-center gap-2.5",
        className
      )}
    >
      {/* 固定方形 Logo 容器 (严格 1:1 正方形比例，支持自适应图片与工业矢量图标) */}
      <div
        className={cn(
          "flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-background/80 shadow-2xs transition-transform group-hover:scale-105",
          variant === "header" ? "size-9.5" : "size-12"
        )}
      >
        {hasValidImage && resolvedSrc ? (
          <img
            src={resolvedSrc}
            alt={cleanAltText(logo?.alt, siteName)}
            width={variant === "header" ? 38 : 48}
            height={variant === "header" ? 38 : 48}
            loading={variant === "header" ? "eager" : "lazy"}
            fetchPriority={variant === "header" ? "high" : "low"}
            decoding="async"
            data-image-component=""
            onError={() => setImageError(true)}
            className="size-full object-contain p-1"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-primary text-primary-foreground">
            <Printer
              className={cn(variant === "header" ? "size-5" : "size-6.5")}
            />
          </div>
        )}
      </div>

      {/* 品牌中英双语文字与排版 */}
      {showText && (
        <div
          className={cn(
            "flex flex-col",
            isVertical ? "items-center" : "items-start"
          )}
        >
          {variant === "header" ? (
            <>
              <span className="font-heading text-base leading-tight font-bold tracking-tight text-foreground">
                {lang === "zh" ? "诚铭印刷" : "Chengming Print"}
              </span>
            </>
          ) : (
            <>
              <span className="font-heading text-base leading-tight font-bold tracking-tight text-foreground">
                {lang === "zh"
                  ? "佛山市诚铭印刷有限公司"
                  : "Foshan Chengming Printing Co., Ltd."}
              </span>
            </>
          )}
        </div>
      )}
    </a>
  )
}
