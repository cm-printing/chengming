"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react"
import {
  formatLocalizedUrl,
  resolveNavUrl,
  type MenuItem,
  type SubMenuItem,
} from "@/lib/nav"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/common/Logo"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "../ThemeToggle"
import { GlobalSearchDialog } from "@/components/common/GlobalSearchDialog"
import { LanguageSwitcher } from "./LanguageSwitcher"
import { getMenuItemTargetPath, isMenuItemActive } from "./nav-utils"

export interface MobileNavProps {
  lang: Lang
  currentPath: string
  menu: MenuItem[]
  siteName?: string
  logo?: {
    image?: string
    alt?: string
  } | null
  inverted?: boolean
  onOpenChange?: (open: boolean) => void
}

/**
 * 移动端全屏导航组件（零 Motion 依赖，纯 CSS GPU 合成动画 + Base UI Dialog 无障碍）
 * - Sheet 铺满整个屏幕 (inset-0 w-screen h-dvh)，采用 ease-in-out (cubic-bezier(0.65, 0, 0.35, 1))
 * - 默认仅显示 5 项一级导航，点击带二级菜单项后采用纯 CSS Grid (0fr -> 1fr) 单开互斥手风琴原地展开
 */
export function MobileNav({
  lang,
  currentPath,
  menu,
  siteName = "诚铭印刷",
  logo,
  inverted = false,
  onOpenChange,
}: MobileNavProps) {
  const [open, setOpen] = React.useState(false)
  const [expandedPath, setExpandedPath] = React.useState<string | null>(null)

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      setOpen(nextOpen)
      onOpenChange?.(nextOpen)
      if (!nextOpen) {
        setExpandedPath(null)
      }
    },
    [onOpenChange]
  )

  const closeDrawer = React.useCallback(() => {
    setOpen(false)
    onOpenChange?.(false)
    setExpandedPath(null)
  }, [onOpenChange])

  const toggleSection = React.useCallback((basePath: string) => {
    setExpandedPath((prev) => (prev === basePath ? null : basePath))
  }, [])

  const formatSubUrl = React.useCallback(
    (subItem: SubMenuItem, basePath: string) => {
      return formatLocalizedUrl(lang, resolveNavUrl(subItem, basePath))
    },
    [lang]
  )

  return (
    <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 lg:hidden">
      <GlobalSearchDialog
        lang={lang}
        triggerVariant="icon"
        className={cn(
          "size-9 [&_svg]:size-4.5",
          inverted &&
            "!bg-transparent !text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:!bg-white/15 hover:!text-white"
        )}
      />

      <LanguageSwitcher
        lang={lang}
        currentPath={currentPath}
        inverted={inverted}
        size="mobile"
      />

      <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
        <DialogPrimitive.Trigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label={
                lang === "zh" ? "打开移动端导航菜单" : "Open mobile navigation"
              }
              className={cn(
                "size-9",
                inverted
                  ? "!bg-transparent !text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:!bg-white/15 hover:!text-white"
                  : "text-foreground"
              )}
            />
          }
        >
          <Menu className="size-5" />
        </DialogPrimitive.Trigger>

        <DialogPrimitive.Portal>
          {/* 纯 CSS GPU 遮罩层淡入淡出 (ease-in-out) */}
          <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs transition-opacity duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] data-ending-style:opacity-0 data-starting-style:opacity-0" />

          {/* 纯 CSS GPU 全屏 Sheet (inset-0 w-screen h-dvh，右侧平滑滑入，ease-in-out) */}
          <DialogPrimitive.Popup className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-background text-foreground transition-transform duration-[380ms] ease-[cubic-bezier(0.65,0,0.35,1)] outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full">
            {/* 全屏顶栏：与主 Header 等高 h-16 */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4 sm:px-6">
              <DialogPrimitive.Title className="flex items-center">
                <Logo
                  lang={lang}
                  logo={logo}
                  siteName={siteName}
                  variant="header"
                  onClick={closeDrawer}
                />
              </DialogPrimitive.Title>

              <DialogPrimitive.Close
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={lang === "zh" ? "关闭菜单" : "Close navigation"}
                    className="size-9 text-muted-foreground hover:text-foreground"
                  />
                }
              >
                <X className="size-5" />
              </DialogPrimitive.Close>
            </div>

            {/* 中部滚动区：默认仅显示一级菜单，点击带二级项后纯 CSS Grid 单开互斥手风琴原地展开 */}
            <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-8">
              <nav
                aria-label={
                  lang === "zh" ? "移动端主导航" : "Mobile navigation"
                }
                className="mx-auto flex w-full max-w-xl flex-col divide-y divide-border/60"
              >
                {menu.map((item) => {
                  const key = getMenuItemTargetPath(item)
                  const isActive = isMenuItemActive(currentPath, item)

                  if (item.type === "single_link") {
                    return (
                      <a
                        key={key}
                        href={formatLocalizedUrl(lang, item.url)}
                        aria-current={isActive ? "page" : undefined}
                        onClick={closeDrawer}
                        className={cn(
                          "flex items-center justify-between py-4 text-lg font-semibold transition-colors",
                          isActive
                            ? "text-primary"
                            : "text-foreground hover:text-primary"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="size-2 rounded-full bg-primary" />
                        )}
                      </a>
                    )
                  }

                  const isExpanded = expandedPath === item.base_path
                  const hasGroups = Boolean(
                    item.groups && item.groups.length > 0
                  )

                  return (
                    <div key={key} className="flex flex-col">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleSection(item.base_path)}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between py-4 text-left text-lg font-semibold transition-colors",
                          isActive || isExpanded
                            ? "text-primary"
                            : "text-foreground hover:text-primary"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span>{item.label}</span>
                          {isActive && (
                            <span className="size-2 rounded-full bg-primary" />
                          )}
                        </span>
                        <ChevronDown
                          className={cn(
                            "size-5 shrink-0 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
                            isExpanded && "rotate-180 text-primary"
                          )}
                        />
                      </button>

                      {/* 纯 CSS Grid 原地展开容器 (0fr <-> 1fr, ease-in-out) */}
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
                          isExpanded
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        )}
                        aria-hidden={!isExpanded}
                      >
                        <div className="overflow-hidden">
                          <div className="flex flex-col gap-3 pb-4 pl-1">
                            {/* 展开区首位：直达该板块总览（走进诚铭横幅版式已内置关于页面入口，不再重复展示） */}
                            {item.overview_label &&
                              item.layout !== "featured-banners" && (
                                <a
                                  href={formatLocalizedUrl(lang, item.base_path)}
                                  tabIndex={isExpanded ? 0 : -1}
                                  onClick={closeDrawer}
                                  className="flex items-center justify-between rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
                                >
                                  <span>{item.overview_label}</span>
                                  <ArrowRight className="size-4 shrink-0" />
                                </a>
                              )}

                            {hasGroups && item.groups ? (
                              <div className="flex flex-col gap-3">
                                {item.groups.map((group, gIdx) => (
                                  <div
                                    key={gIdx}
                                    className="rounded-xl border border-border/60 bg-muted/20 p-3.5"
                                  >
                                    <span className="mb-2 block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                      {group.title}
                                    </span>
                                    <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                                      {group.items.map((sub, sIdx) => (
                                        <a
                                          key={sIdx}
                                          href={formatSubUrl(
                                            sub,
                                            item.base_path
                                          )}
                                          tabIndex={isExpanded ? 0 : -1}
                                          onClick={closeDrawer}
                                          className="py-2 text-sm font-medium text-foreground/85 transition-colors hover:text-primary"
                                        >
                                          {sub.label}
                                        </a>
                                      ))}
                                    </div>
                                    {group.footer_link && (
                                      <div className="mt-2 border-t border-border/50 pt-2">
                                        <a
                                          href={formatLocalizedUrl(
                                            lang,
                                            group.footer_link.url
                                          )}
                                          tabIndex={isExpanded ? 0 : -1}
                                          onClick={closeDrawer}
                                          className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
                                        >
                                          <span>{group.footer_link.label}</span>
                                          <ArrowRight className="size-3.5" />
                                        </a>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="flex flex-col divide-y divide-border/40 rounded-xl border border-border/60 bg-muted/20 px-3.5">
                                {item.sub_menu.map((sub, sIdx) => (
                                  <a
                                    key={sIdx}
                                    href={formatSubUrl(sub, item.base_path)}
                                    tabIndex={isExpanded ? 0 : -1}
                                    onClick={closeDrawer}
                                    className="flex items-center justify-between py-3 text-sm font-medium text-foreground/85 transition-colors hover:text-primary"
                                  >
                                    <span>{sub.label}</span>
                                    <ArrowRight className="size-3.5 text-muted-foreground/70" />
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </nav>
            </div>

            {/* 底部固定栏：外观主题、打样按钮与客服热线 */}
            <div className="shrink-0 border-t border-border bg-muted/30 px-5 py-4 sm:px-8">
              <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
                <div className="flex items-center justify-between py-0.5">
                  <span className="text-sm font-medium text-muted-foreground">
                    {lang === "zh" ? "外观主题" : "Theme"}
                  </span>
                  <ThemeToggle lang={lang} showLabel />
                </div>
                <Button
                  className="h-11 w-full text-base font-semibold"
                  nativeButton={false}
                  render={<a href={formatLocalizedUrl(lang, "/contact")} />}
                  onClick={closeDrawer}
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
            </div>
          </DialogPrimitive.Popup>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  )
}
