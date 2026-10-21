"use client"

import * as React from "react"
import { Printer } from "lucide-react"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"

export interface LogoProps {
  lang: Lang
  logo?: {
    image?: string
    alt?: string
  } | null
  siteName?: string
  variant?: "header" | "footer"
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
  className,
  showText = true,
  href,
  onClick,
}: LogoProps) {
  const [imageError, setImageError] = React.useState(false)
  const targetHref = href ?? `/${lang}`

  const hasValidImage = Boolean(logo?.image) && !imageError

  return (
    <a
      href={targetHref}
      onClick={onClick}
      className={cn(
        "group flex items-center gap-2.5 transition-opacity hover:opacity-90 select-none",
        className
      )}
    >
      {hasValidImage ? (
        <img
          src={logo!.image}
          alt={logo?.alt || siteName}
          onError={() => setImageError(true)}
          className={cn(
            "object-contain",
            variant === "header"
              ? "h-9 w-auto max-w-[140px]"
              : "h-10 w-auto max-w-[160px]"
          )}
        />
      ) : (
        /* 兜底品牌矢量图标 */
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-2xs transition-transform group-hover:scale-105",
            variant === "header" ? "size-9" : "size-10"
          )}
        >
          <Printer className={cn(variant === "header" ? "size-5" : "size-5.5")} />
        </div>
      )}

      {/* 品牌中英双语文字与排版（支持在纯图片模式下按需隐藏，或在兜底时自适应呈现） */}
      {showText && (
        <div className="flex flex-col">
          {variant === "header" ? (
            <>
              <span className="font-heading text-base font-bold leading-tight tracking-tight text-foreground">
                {lang === "zh" ? "诚铭印刷" : "Chengming Print"}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                {lang === "zh" ? "工业级智能印刷工厂" : "Precision Pressroom"}
              </span>
            </>
          ) : (
            <>
              <span className="font-heading text-sm font-bold leading-tight tracking-tight text-foreground">
                {lang === "zh"
                  ? "佛山市诚铭印刷有限公司"
                  : "Foshan Chengming Printing Co., Ltd."}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                {lang === "zh"
                  ? "精工智印 · 毫厘质感 · 全球交付"
                  : "Precision Print Engineering"}
              </span>
            </>
          )}
        </div>
      )}
    </a>
  )
}
