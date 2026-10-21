"use client"

import * as React from "react"
import {
  Menu,
  Phone,
  Printer,
  Sparkles,
  ChevronDown,
  Check,
} from "lucide-react"
import { resolveNavUrl, type MenuItem, type SubMenuItem } from "@/lib/nav"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "./ThemeToggle"

// 高清矢量国旗组件 (确保跨平台与 Windows 系统绝对一致展示)
export function ChinaFlag({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={cn(
        "shrink-0 overflow-hidden rounded-[2px] shadow-xs",
        className
      )}
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#DE2910" />
      <polygon
        points="4.8,2.4 5.3,3.8 6.7,3.8 5.6,4.6 6.0,6.0 4.8,5.1 3.6,6.0 4.0,4.6 2.9,3.8 4.3,3.8"
        fill="#FFDE00"
      />
      <circle cx="8" cy="2" r="0.7" fill="#FFDE00" />
      <circle cx="9.5" cy="3.5" r="0.7" fill="#FFDE00" />
      <circle cx="9.5" cy="5.8" r="0.7" fill="#FFDE00" />
      <circle cx="8" cy="7.2" r="0.7" fill="#FFDE00" />
    </svg>
  )
}

export function UKFlag({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={cn(
        "shrink-0 overflow-hidden rounded-[2px] shadow-xs",
        className
      )}
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="2.8" />
    </svg>
  )
}

export interface HeaderProps {
  lang: Lang
  currentPath: string
  navigation: {
    menu: MenuItem[]
  }
  siteName?: string
}

export function Header({
  lang,
  currentPath,
  navigation,
  siteName = "诚铭印刷",
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false)

  // 计算语言切换目标链接
  const getLangSwitchUrl = (targetLang: Lang) => {
    if (targetLang === lang) return currentPath
    if (currentPath.startsWith(`/${lang}`)) {
      return currentPath.replace(`/${lang}`, `/${targetLang}`)
    }
    return `/${targetLang}`
  }

  // 拼接多语言 URL
  const formatUrl = React.useCallback(
    (subItem: SubMenuItem, basePath: string) => {
      const rawUrl = resolveNavUrl(subItem, basePath)
      if (
        rawUrl.startsWith("http://") ||
        rawUrl.startsWith("https://") ||
        rawUrl.startsWith("#")
      ) {
        return rawUrl
      }
      const clean = rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`
      return `/${lang}${clean}`
    },
    [lang]
  )

  const formatSingleUrl = React.useCallback(
    (url: string) => {
      if (
        url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("#")
      ) {
        return url
      }
      const clean = url.startsWith("/") ? url : `/${url}`
      return `/${lang}${clean}`
    },
    [lang]
  )

  const handleLangNavigate = (targetLang: Lang) => {
    const targetUrl = getLangSwitchUrl(targetLang)
    window.location.href = targetUrl
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 1. 品牌 Logo 与企业名称 */}
        <div className="flex items-center gap-6">
          <a
            href={`/${lang}`}
            className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Printer className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-base leading-tight font-bold tracking-tight text-foreground">
                {lang === "zh" ? "诚铭印刷" : "Chengming Print"}
              </span>
              <span className="text-[10px] tracking-wider text-muted-foreground uppercase">
                {lang === "zh" ? "工业级智能印刷工厂" : "Precision Pressroom"}
              </span>
            </div>
          </a>

          {/* 2. 桌面端导航菜单 (lg & xl) */}
          <nav className="hidden items-center lg:flex">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                {navigation.menu.map((item, idx) => {
                  if (item.type === "single_link") {
                    return (
                      <NavigationMenuItem key={idx}>
                        <NavigationMenuLink
                          href={formatSingleUrl(item.url)}
                          className="text-sm font-medium text-foreground/80 hover:text-foreground"
                        >
                          {item.label}
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    )
                  }

                  // Dropdown Menu
                  return (
                    <NavigationMenuItem key={idx}>
                      <NavigationMenuTrigger className="text-sm font-medium text-foreground/80 hover:text-foreground">
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="p-3">
                        <div className="grid w-[460px] gap-2">
                          {item.overview_label && (
                            <a
                              href={`/${lang}${item.base_path}`}
                              className="group flex items-center justify-between rounded-md border border-border/60 bg-muted/40 p-2.5 transition-colors hover:bg-muted"
                            >
                              <div className="flex items-center gap-2">
                                <Sparkles className="size-4 text-primary" />
                                <span className="text-sm font-semibold text-foreground">
                                  {item.overview_label}
                                </span>
                              </div>
                              <span className="text-sm text-muted-foreground group-hover:text-foreground">
                                {lang === "zh" ? "进入列表 →" : "View All →"}
                              </span>
                            </a>
                          )}

                          <div className="grid grid-cols-2 gap-1.5 pt-1">
                            {item.sub_menu.map((sub, sIdx) => {
                              const href = formatUrl(sub, item.base_path)
                              return (
                                <a
                                  key={sIdx}
                                  href={href}
                                  className="flex flex-col rounded-md p-2 transition-colors hover:bg-muted"
                                >
                                  <div className="flex items-center gap-1.5">
                                    <span className="size-1.5 rounded-full bg-primary/60" />
                                    <span className="text-sm leading-snug font-medium text-foreground">
                                      {sub.label}
                                    </span>
                                  </div>
                                </a>
                              )
                            })}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  )
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
        </div>

        {/* 3. 桌面端右侧操作区 (高度严格统一为 h-9，极致对称体验) */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {/* 语言切换下拉菜单 (点击触发，带国旗与状态勾选) */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  aria-label="选择语言 (Select Language)"
                />
              }
            >
              {lang === "zh" ? <ChinaFlag /> : <UKFlag />}
              <span>{lang === "zh" ? "简体中文" : "English"}</span>
              <ChevronDown className="size-3 text-muted-foreground opacity-70" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-36 p-1">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => handleLangNavigate("zh")}
                  className="flex cursor-pointer items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <ChinaFlag />
                    <span>简体中文</span>
                  </div>
                  {lang === "zh" && (
                    <Check className="size-3.5 shrink-0 text-primary" />
                  )}
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => handleLangNavigate("en")}
                  className="flex cursor-pointer items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <UKFlag />
                    <span>English</span>
                  </div>
                  {lang === "en" && (
                    <Check className="size-3.5 shrink-0 text-primary" />
                  )}
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <ThemeToggle />

          <Button size="default" render={<a href={`/${lang}/contact`} />}>
            {lang === "zh" ? "申请打样 / 询价" : "Get a Quote"}
          </Button>
        </div>

        {/* 4. 移动端 (sm & md) 汉堡菜单入口与快捷操作 */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* 移动端语言切换下拉 */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 gap-1 px-2 text-sm font-medium"
                  aria-label="语言切换"
                />
              }
            >
              {lang === "zh" ? (
                <ChinaFlag className="size-3.5" />
              ) : (
                <UKFlag className="size-3.5" />
              )}
              <span>{lang === "zh" ? "中" : "EN"}</span>
              <ChevronDown className="size-3 opacity-60" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-32 p-1">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => handleLangNavigate("zh")}
                  className="flex cursor-pointer items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-1.5">
                    <ChinaFlag className="size-3.5" />
                    <span>中文</span>
                  </div>
                  {lang === "zh" && <Check className="size-3 text-primary" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleLangNavigate("en")}
                  className="flex cursor-pointer items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-1.5">
                    <UKFlag className="size-3.5" />
                    <span>English</span>
                  </div>
                  {lang === "en" && <Check className="size-3 text-primary" />}
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <ThemeToggle />

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Open mobile navigation"
                  className="size-8 text-foreground"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[300px] flex-col p-0 sm:w-[360px]"
            >
              <SheetHeader className="border-b border-border p-4 text-left">
                <SheetTitle className="flex items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Printer className="size-4" />
                  </div>
                  <span>{siteName}</span>
                </SheetTitle>
              </SheetHeader>

              {/* 移动端菜单列表滚动区 */}
              <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
                {navigation.menu.map((item, idx) => {
                  if (item.type === "single_link") {
                    return (
                      <div key={idx} className="border-b border-border/50 pb-2">
                        <a
                          href={formatSingleUrl(item.url)}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-base font-medium text-foreground transition-colors hover:text-primary"
                        >
                          {item.label}
                        </a>
                      </div>
                    )
                  }

                  // Dropdown Group in Mobile
                  return (
                    <div
                      key={idx}
                      className="flex flex-col gap-2 border-b border-border/50 pb-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-foreground/70">
                          {item.label}
                        </span>
                        {item.overview_label && (
                          <a
                            href={`/${lang}${item.base_path}`}
                            onClick={() => setMobileOpen(false)}
                            className="text-sm font-medium text-primary"
                          >
                            {item.overview_label} →
                          </a>
                        )}
                      </div>
                      <div className="grid grid-cols-1 gap-1 pl-2">
                        {item.sub_menu.map((sub, sIdx) => {
                          const href = formatUrl(sub, item.base_path)
                          return (
                            <a
                              key={sIdx}
                              href={href}
                              onClick={() => setMobileOpen(false)}
                              className="py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                            >
                              {sub.label}
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* 移动端底部快捷联系区 */}
              <div className="flex flex-col gap-3 border-t border-border bg-muted/30 p-4">
                <Button
                  className="w-full"
                  render={
                    <a
                      href={`/${lang}/contact`}
                      onClick={() => setMobileOpen(false)}
                    />
                  }
                >
                  {lang === "zh"
                    ? "申请打样 & 商务询价"
                    : "Get a Quote & Proof"}
                </Button>
                <a
                  href="tel:+8675788886666"
                  className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <Phone className="size-3.5" />
                  <span>+86 (757) 8888-6666</span>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
