"use client"

import * as React from "react"
import { formatLocalizedUrl, type MenuItem } from "@/lib/nav"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/common/Logo"
import { Button } from "@/components/ui/button"
import { GlobalSearchDialog } from "@/components/common/GlobalSearchDialog"
import { ThemeToggle } from "./ThemeToggle"
import { DesktopNav } from "./header/DesktopNav"
import { MobileNav } from "./header/MobileNav"
import { LanguageSwitcher } from "./header/LanguageSwitcher"

export interface HeaderProps {
  lang: Lang
  currentPath: string
  navigation: {
    menu: MenuItem[]
  }
  siteName?: string
  logo?: {
    image?: string
    alt?: string
  } | null
  transparentHeader?: boolean
}

/**
 * 全局 Header 薄壳编排器（零 JS 动效库开销，纯 CSS GPU 合成过渡）
 * - PC 端导航 (DesktopNav，基于 Shadcn NavigationMenu) 与移动端导航 (MobileNav，纯 CSS 全屏 Sheet) 独立解耦
 */
export function Header({
  lang,
  currentPath,
  navigation,
  siteName = "诚铭印刷",
  logo,
  transparentHeader = false,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isHidden, setIsHidden] = React.useState(false)
  const [isHeaderHovered, setIsHeaderHovered] = React.useState(false)
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const headerRef = React.useRef<HTMLElement>(null)
  const lastScrollYRef = React.useRef(0)
  const isMenuOpenRef = React.useRef(false)
  const isMobileMenuOpenRef = React.useRef(false)

  React.useEffect(() => {
    isMenuOpenRef.current = isMenuOpen
    if (isMenuOpen) setIsHidden(false)
  }, [isMenuOpen])

  React.useEffect(() => {
    isMobileMenuOpenRef.current = isMobileMenuOpen
    if (isMobileMenuOpen) setIsHidden(false)
  }, [isMobileMenuOpen])

  React.useEffect(() => {
    const HIDE_OFFSET_PX = 80
    const DOWN_THRESHOLD_PX = 8
    const UP_THRESHOLD_PX = 6

    lastScrollYRef.current = Math.max(0, window.scrollY)
    setIsScrolled(transparentHeader ? window.scrollY > 24 : false)

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY)

      if (transparentHeader) {
        setIsScrolled(currentY > 24)
      }

      if (
        currentY <= HIDE_OFFSET_PX ||
        isMenuOpenRef.current ||
        isMobileMenuOpenRef.current
      ) {
        setIsHidden(false)
        lastScrollYRef.current = currentY
        return
      }

      const delta = currentY - lastScrollYRef.current
      if (delta >= DOWN_THRESHOLD_PX) {
        setIsHidden(true)
        lastScrollYRef.current = currentY
      } else if (delta <= -UP_THRESHOLD_PX) {
        setIsHidden(false)
        lastScrollYRef.current = currentY
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [transparentHeader])

  const isTransparent =
    transparentHeader && !isScrolled && !isHeaderHovered && !isMenuOpen
  const isSolidSurface = isMenuOpen || isHeaderHovered
  const shouldHide = isHidden && !isMenuOpen && !isMobileMenuOpen

  return (
    <header
      ref={headerRef}
      onMouseEnter={() => setIsHeaderHovered(true)}
      onMouseLeave={() => setIsHeaderHovered(false)}
      onFocusCapture={() => setIsHidden(false)}
      className={cn(
        "z-40 w-full transition-[translate,transform,opacity,background-color,border-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[translate,transform,opacity]",
        shouldHide
          ? "pointer-events-none -translate-y-full opacity-0"
          : "translate-y-0 opacity-100",
        transparentHeader
          ? cn(
              "fixed inset-x-0 top-0",
              isTransparent
                ? "border-b-0 bg-gradient-to-b from-black/70 via-black/35 to-transparent text-white"
                : isSolidSurface
                  ? "border-b border-border bg-background text-foreground shadow-none"
                  : "border-b border-border bg-background/95 text-foreground shadow-xs backdrop-blur-md"
            )
          : cn(
              "sticky top-0 border-b border-border text-foreground",
              isSolidSurface
                ? "bg-background shadow-none"
                : "bg-background/95 shadow-xs backdrop-blur-md"
            )
      )}
    >
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:h-20 lg:gap-2 lg:px-5 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:items-center xl:gap-4 xl:px-8 2xl:px-12">
        {/* 1. 左侧：无边框透明 PNG Logo */}
        <div className="flex shrink-0 items-center xl:justify-self-start">
          <Logo
            lang={lang}
            logo={logo}
            siteName={siteName}
            variant="header"
            inverted={isTransparent}
            className="lg:gap-2 xl:gap-3"
          />
        </div>

        {/* 2. 中部：PC 端居中导航组件 (Shadcn NavigationMenu + 纯 CSS 下划线 + navbar10 全宽二级面板) */}
        <DesktopNav
          lang={lang}
          currentPath={currentPath}
          menu={navigation.menu}
          inverted={isTransparent}
          anchorRef={headerRef}
          onMenuOpenChange={setIsMenuOpen}
        />

        {/* 3. 右侧：PC 端极简工具区 ([搜索] [主题] [ZH/EN] [CTA]) */}
        <div className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1.5 xl:justify-self-end">
          <GlobalSearchDialog
            lang={lang}
            triggerVariant="icon"
            className={cn(
              "size-9 [&_svg]:size-4.5 xl:size-10",
              isTransparent &&
                "!bg-transparent !text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:!bg-white/15 hover:!text-white focus:!bg-white/15 focus:!text-white"
            )}
          />

          <ThemeToggle lang={lang} inverted={isTransparent} />

          <LanguageSwitcher
            lang={lang}
            currentPath={currentPath}
            inverted={isTransparent}
            size="desktop"
          />

          <Button
            size="default"
            nativeButton={false}
            className={cn(
              "ml-1 h-9 px-3 text-sm font-semibold whitespace-nowrap xl:ml-1.5 xl:h-10 xl:px-5",
              isTransparent &&
                "!bg-white !text-neutral-950 shadow-sm hover:!bg-white/90"
            )}
            render={<a href={formatLocalizedUrl(lang, "/contact")} />}
          >
            {lang === "zh" ? "申请打样 / 询价" : "Get a Quote"}
          </Button>
        </div>

        {/* 4. 移动端独立导航组件 (纯 CSS 全屏 Sheet + 单开互斥手风琴) */}
        <MobileNav
          lang={lang}
          currentPath={currentPath}
          menu={navigation.menu}
          siteName={siteName}
          logo={logo}
          inverted={isTransparent}
          onOpenChange={setIsMobileMenuOpen}
        />
      </div>
    </header>
  )
}
