"use client"

import * as React from "react"
import { Menu, Sparkles, ChevronDown, Check } from "lucide-react"
import {
  resolveNavUrl,
  formatLocalizedUrl,
  type MenuItem,
  type SubMenuItem,
} from "@/lib/nav"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/common/Logo"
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
import { GlobalSearchDialog } from "@/components/common/GlobalSearchDialog"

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
  logo?: {
    image?: string
    alt?: string
  } | null
}

export function Header({
  lang,
  currentPath,
  navigation,
  siteName = "诚铭印刷",
  logo,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false)

  // 计算语言切换目标链接
  const getLangSwitchUrl = (targetLang: Lang) => {
    return formatLocalizedUrl(targetLang, currentPath)
  }

  // 拼接多语言 URL
  const formatUrl = React.useCallback(
    (subItem: SubMenuItem, basePath: string) => {
      const rawUrl = resolveNavUrl(subItem, basePath)
      return formatLocalizedUrl(lang, rawUrl)
    },
    [lang]
  )

  const formatSingleUrl = React.useCallback(
    (url: string) => {
      return formatLocalizedUrl(lang, url)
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
        {/* 1. 品牌 Logo 与企业名称 (支持 CMS 自定义上传，代码兜底) */}
        <div className="flex shrink-0 items-center gap-6">
          <Logo lang={lang} logo={logo} siteName={siteName} variant="header" />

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
                          <span className="link-underline-slide">
                            {item.label}
                          </span>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    )
                  }

                  // Dropdown Menu 区分单列或左右分栏 Box 布局 (分类 vs 项目)
                  const projectItems = item.sub_menu.filter(
                    (s) => s.type === "project_link"
                  )
                  const categoryItems = item.sub_menu.filter(
                    (s) => s.type !== "project_link"
                  )
                  const hasSplitBoxes = projectItems.length > 0

                  return (
                    <NavigationMenuItem key={idx}>
                      <NavigationMenuTrigger className="text-sm font-medium text-foreground/80 hover:text-foreground">
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="p-3">
                        <div
                          className={cn(
                            "grid gap-2.5",
                            hasSplitBoxes ? "w-[800px]" : "w-[460px]"
                          )}
                        >
                          {item.overview_label && (
                            <a
                              href={formatLocalizedUrl(lang, item.base_path)}
                              className="group flex items-center justify-between rounded-lg border border-border/60 bg-muted/40 p-2.5 transition-colors hover:bg-muted"
                            >
                              <div className="flex items-center gap-2">
                                <Sparkles className="size-4 text-primary" />
                                <span className="link-underline-slide text-sm font-semibold text-foreground">
                                  {item.overview_label}
                                </span>
                              </div>
                              <span className="text-sm text-muted-foreground group-hover:text-foreground">
                                {lang === "zh" ? "进入列表 →" : "View All →"}
                              </span>
                            </a>
                          )}

                          {hasSplitBoxes ? (
                            <div className="grid grid-cols-12 gap-3 pt-0.5">
                              {/* 左侧：分类 Box */}
                              <div className="col-span-7 flex flex-col rounded-xl border border-border/70 bg-muted/20 p-3">
                                <div className="mb-2 flex items-center justify-between border-b border-border/40 px-1 pb-1.5">
                                  <span className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                                    {lang === "zh"
                                      ? "产品工艺分类"
                                      : "Product Categories"}
                                  </span>
                                  <span className="text-[11px] text-muted-foreground/80">
                                    {categoryItems.length}{" "}
                                    {lang === "zh" ? "个品类" : "Types"}
                                  </span>
                                </div>
                                <div className="grid grid-cols-2 gap-1">
                                  {categoryItems.map((sub, sIdx) => {
                                    const href = formatUrl(sub, item.base_path)
                                    return (
                                      <a
                                        key={sIdx}
                                        href={href}
                                        className="flex items-center gap-1.5 rounded-md p-2 transition-colors hover:bg-muted"
                                      >
                                        <span className="size-1.5 shrink-0 rounded-full bg-primary/60" />
                                        <span className="link-underline-slide text-sm leading-snug font-medium text-foreground">
                                          {sub.label}
                                        </span>
                                      </a>
                                    )
                                  })}
                                </div>
                                <div className="mt-2.5 border-t border-border/40 px-1 pt-2">
                                  <a
                                    href={formatLocalizedUrl(
                                      lang,
                                      "/products/category"
                                    )}
                                    className="flex items-center justify-between text-sm font-semibold text-primary transition-colors"
                                  >
                                    <span className="link-underline-slide">
                                      {lang === "zh"
                                        ? "查看所有工艺品类与简介 →"
                                        : "All Craft Categories →"}
                                    </span>
                                  </a>
                                </div>
                              </div>

                              {/* 右侧：项目案例 Box */}
                              <div className="col-span-5 flex flex-col rounded-xl border border-border/70 bg-muted/20 p-3">
                                <div className="mb-2 flex items-center justify-between border-b border-border/40 px-1 pb-1.5">
                                  <span className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                                    {lang === "zh"
                                      ? "客户案例 / 项目"
                                      : "Client Projects"}
                                  </span>
                                  <span className="text-[11px] text-muted-foreground/80">
                                    {projectItems.length}{" "}
                                    {lang === "zh" ? "个项目" : "Projects"}
                                  </span>
                                </div>
                                <div className="flex flex-col gap-1">
                                  {projectItems.map((sub, sIdx) => {
                                    const href = formatUrl(sub, item.base_path)
                                    return (
                                      <a
                                        key={sIdx}
                                        href={href}
                                        className="flex items-center gap-1.5 rounded-md p-2 transition-colors hover:bg-muted"
                                      >
                                        <span className="size-1.5 shrink-0 rounded-full bg-amber-500/80" />
                                        <span className="link-underline-slide text-sm leading-snug font-medium text-foreground">
                                          {sub.label}
                                        </span>
                                      </a>
                                    )
                                  })}
                                </div>
                                <div className="mt-2.5 border-t border-border/40 px-1 pt-2">
                                  <a
                                    href={formatLocalizedUrl(
                                      lang,
                                      "/products/project"
                                    )}
                                    className="flex items-center justify-between text-sm font-semibold text-primary transition-colors"
                                  >
                                    <span className="link-underline-slide">
                                      {lang === "zh"
                                        ? "查看所有精选案例项目 →"
                                        : "All Client Projects →"}
                                    </span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          ) : (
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
                                      <span className="link-underline-slide text-sm leading-snug font-medium text-foreground">
                                        {sub.label}
                                      </span>
                                    </div>
                                  </a>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  )
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
        </div>

        {/* 2.5 移动端与平板端 (< lg) 顶栏居中搜索输入框 (InputGroup 样式，点击呼出全局大搜索弹窗) */}
        <div className="flex min-w-0 flex-1 items-center justify-center px-1.5 sm:px-4 lg:hidden">
          <GlobalSearchDialog
            lang={lang}
            triggerVariant="mobile-header-input"
            className="w-full max-w-[200px] sm:max-w-xs"
          />
        </div>

        {/* 3. 桌面端右侧操作区 (高度严格统一为 h-9，极致对称体验) */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <GlobalSearchDialog lang={lang} triggerVariant="header-input" />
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

          <Button
            size="default"
            nativeButton={false}
            render={<a href={formatLocalizedUrl(lang, "/contact")} />}
          >
            {lang === "zh" ? "申请打样 / 询价" : "Get a Quote"}
          </Button>
        </div>

        {/* 4. 移动端 (sm & md) 汉堡菜单入口与快捷操作 */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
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
                <SheetTitle className="flex items-center">
                  <Logo
                    lang={lang}
                    logo={logo}
                    siteName={siteName}
                    variant="header"
                    onClick={() => setMobileOpen(false)}
                  />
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
                  const projectItems = item.sub_menu.filter(
                    (s) => s.type === "project_link"
                  )
                  const categoryItems = item.sub_menu.filter(
                    (s) => s.type !== "project_link"
                  )
                  const hasSplitBoxes = projectItems.length > 0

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
                            href={formatLocalizedUrl(lang, item.base_path)}
                            onClick={() => setMobileOpen(false)}
                            className="text-sm font-medium text-primary"
                          >
                            {item.overview_label} →
                          </a>
                        )}
                      </div>

                      {hasSplitBoxes ? (
                        <div className="flex flex-col gap-2.5 pt-1">
                          {/* 分类 Box */}
                          <div className="rounded-lg border border-border/60 bg-muted/20 p-2.5">
                            <span className="mb-1 block text-sm font-semibold text-muted-foreground">
                              {lang === "zh" ? "产品分类" : "Categories"}
                            </span>
                            <div className="grid grid-cols-1 gap-1">
                              {categoryItems.map((sub, sIdx) => {
                                const href = formatUrl(sub, item.base_path)
                                return (
                                  <a
                                    key={sIdx}
                                    href={href}
                                    onClick={() => setMobileOpen(false)}
                                    className="py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                  >
                                    <span className="link-underline-slide">
                                      {sub.label}
                                    </span>
                                  </a>
                                )
                              })}
                            </div>
                            <div className="mt-2 border-t border-border/40 pt-1.5">
                              <a
                                href={formatLocalizedUrl(
                                  lang,
                                  "/products/category"
                                )}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1 text-sm font-medium text-primary hover:underline"
                              >
                                {lang === "zh"
                                  ? "查看全部工艺品类 →"
                                  : "All Categories →"}
                              </a>
                            </div>
                          </div>

                          {/* 项目 Box */}
                          <div className="rounded-lg border border-border/60 bg-muted/20 p-2.5">
                            <span className="mb-1 block text-sm font-semibold text-muted-foreground">
                              {lang === "zh" ? "客户案例" : "Projects"}
                            </span>
                            <div className="grid grid-cols-1 gap-1">
                              {projectItems.map((sub, sIdx) => {
                                const href = formatUrl(sub, item.base_path)
                                return (
                                  <a
                                    key={sIdx}
                                    href={href}
                                    onClick={() => setMobileOpen(false)}
                                    className="py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                  >
                                    {sub.label}
                                  </a>
                                )
                              })}
                            </div>
                            <div className="mt-2 border-t border-border/40 pt-1.5">
                              <a
                                href={formatLocalizedUrl(
                                  lang,
                                  "/products/project"
                                )}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1 text-sm font-medium text-primary hover:underline"
                              >
                                {lang === "zh"
                                  ? "查看全部客户案例 →"
                                  : "All Projects →"}
                              </a>
                            </div>
                          </div>
                        </div>
                      ) : (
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
                                <span className="link-underline-slide">
                                  {sub.label}
                                </span>
                              </a>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* 移动端底部快捷联系区 */}
              <div className="flex flex-col gap-3 border-t border-border bg-muted/30 p-4">
                <Button
                  className="w-full"
                  nativeButton={false}
                  render={<a href={formatLocalizedUrl(lang, "/contact")} />}
                  onClick={() => setMobileOpen(false)}
                >
                  {lang === "zh" ? "申请免费打样" : "Request a Sample"}
                </Button>
                <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                  <span>{lang === "zh" ? "客服热线：" : "Support: "}</span>
                  <a
                    href="tel:+8675788886666"
                    className="font-medium text-foreground hover:underline"
                  >
                    +86 (757) 8888-6666
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
