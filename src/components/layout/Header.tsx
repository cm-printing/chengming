"use client"

import * as React from "react"
import { Globe, Menu, Phone, Printer, Sparkles } from "lucide-react"
import { resolveNavUrl, type MenuItem, type SubMenuItem } from "@/lib/nav"
import type { Lang } from "@/lib/meta"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "./ThemeToggle"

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
  const switchLangTarget = React.useMemo(() => {
    const targetLang = lang === "zh" ? "en" : "zh"
    if (currentPath.startsWith(`/${lang}`)) {
      return currentPath.replace(`/${lang}`, `/${targetLang}`)
    }
    return `/${targetLang}`
  }, [lang, currentPath])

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
              <span className="font-heading text-base font-bold leading-tight tracking-tight text-foreground">
                {lang === "zh" ? "诚铭印刷" : "Chengming Print"}
              </span>
              <span className="text-[10px] tracking-wider text-muted-foreground uppercase">
                {lang === "zh" ? "工业级智能印刷工厂" : "Precision Pressroom"}
              </span>
            </div>
          </a>

          {/* 2. 桌面端导航菜单 (lg & xl) */}
          <nav className="hidden lg:flex items-center">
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
                              <span className="text-xs text-muted-foreground group-hover:text-foreground">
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
                                    <span className="text-sm font-medium text-foreground leading-snug">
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

        {/* 3. 桌面端右侧操作区 (lg & xl) */}
        <div className="hidden lg:flex items-center gap-2 sm:gap-3">
          {/* 语言切换 */}
          <a
            href={switchLangTarget}
            className="inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title={lang === "zh" ? "Switch to English" : "切换为简体中文"}
          >
            <Globe className="size-3.5" />
            <span>{lang === "zh" ? "EN" : "中"}</span>
          </a>

          {/* 暗黑/明亮模式切换 */}
          <ThemeToggle />

          {/* 行动号召：立即打样 / 询价 */}
          <Button
            size="sm"
            className="font-medium shadow-sm"
            render={<a href={`/${lang}/contact`} />}
          >
            {lang === "zh" ? "申请打样 / 询价" : "Get a Quote"}
          </Button>
        </div>

        {/* 4. 移动端 (sm & md) 汉堡菜单入口 */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* 移动端语言快速切换 */}
          <a
            href={switchLangTarget}
            className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Globe className="size-3.5" />
            <span>{lang === "zh" ? "EN" : "中"}</span>
          </a>

          <ThemeToggle />

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Open mobile navigation"
                  className="text-foreground"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px] p-0 flex flex-col">
              <SheetHeader className="p-4 border-b border-border text-left">
                <SheetTitle className="flex items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Printer className="size-4" />
                  </div>
                  <span>{siteName}</span>
                </SheetTitle>
              </SheetHeader>

              {/* 移动端菜单列表滚动区 */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                {navigation.menu.map((item, idx) => {
                  if (item.type === "single_link") {
                    return (
                      <div key={idx} className="border-b border-border/50 pb-2">
                        <a
                          href={formatSingleUrl(item.url)}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-base font-medium text-foreground hover:text-primary transition-colors"
                        >
                          {item.label}
                        </a>
                      </div>
                    )
                  }

                  // Dropdown Group in Mobile
                  return (
                    <div key={idx} className="flex flex-col gap-2 border-b border-border/50 pb-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-foreground/70">
                          {item.label}
                        </span>
                        {item.overview_label && (
                          <a
                            href={`/${lang}${item.base_path}`}
                            onClick={() => setMobileOpen(false)}
                            className="text-xs text-primary font-medium"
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
                              className="py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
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
              <div className="border-t border-border p-4 bg-muted/30 flex flex-col gap-3">
                <Button
                  className="w-full"
                  render={
                    <a
                      href={`/${lang}/contact`}
                      onClick={() => setMobileOpen(false)}
                    />
                  }
                >
                  {lang === "zh" ? "申请打样 & 商务询价" : "Get a Quote & Proof"}
                </Button>
                <a
                  href="tel:+8675788886666"
                  className="flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-foreground"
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
