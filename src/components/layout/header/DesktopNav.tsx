"use client"

import * as React from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import {
  formatLocalizedUrl,
  resolveNavUrl,
  type MenuItem,
  type SubMenuItem,
} from "@/lib/nav"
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
import { getMenuItemTargetPath, isMenuItemActive } from "./nav-utils"

export interface DesktopNavProps {
  lang: Lang
  currentPath: string
  menu: MenuItem[]
  inverted?: boolean
  onMenuOpenChange?: (open: boolean) => void
}

/**
 * PC 端居中导航组件（基于原生 Shadcn / Base UI NavigationMenu + 纯 CSS GPU 动效）
 * - 零 JS 帧动画开销，彻底消除卡顿
 * - 所有顶栏项统一使用 .nav-underline-wipe (2px，左→右增长 / 左→右收回，ease-in-out)
 */
export function DesktopNav({
  lang,
  currentPath,
  menu,
  inverted = false,
  onMenuOpenChange,
}: DesktopNavProps) {
  const formatSubUrl = React.useCallback(
    (subItem: SubMenuItem, basePath: string) => {
      return formatLocalizedUrl(lang, resolveNavUrl(subItem, basePath))
    },
    [lang]
  )

  return (
    <nav
      aria-label={lang === "zh" ? "主导航" : "Main navigation"}
      className="hidden items-center lg:flex xl:justify-self-center"
    >
      <NavigationMenu
        align="center"
        sideOffset={20}
        onValueChange={(value) => onMenuOpenChange?.(Boolean(value))}
      >
        <NavigationMenuList className="gap-0.5 xl:gap-1.5 2xl:gap-2">
          {menu.map((item) => {
            const isActive = isMenuItemActive(currentPath, item)
            const key = getMenuItemTargetPath(item)

            if (item.type === "single_link") {
              return (
                <NavigationMenuItem key={key}>
                  <NavigationMenuLink
                    href={formatLocalizedUrl(lang, item.url)}
                    aria-current={isActive ? "page" : undefined}
                    data-active={isActive ? "true" : undefined}
                    data-inverted={inverted ? "true" : undefined}
                    className={cn(
                      "nav-underline-wipe inline-flex h-10 items-center justify-center rounded-lg px-2.5 py-0 text-sm font-semibold tracking-tight whitespace-nowrap transition-colors xl:px-3.5 xl:text-[15px] 2xl:text-base",
                      inverted
                        ? cn(
                            "!bg-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:!bg-white/15 hover:!text-white focus:!bg-white/15 focus:!text-white data-active:!bg-transparent",
                            isActive ? "!text-white" : "!text-white/90"
                          )
                        : cn(
                            "hover:bg-muted/60 data-active:bg-transparent",
                            isActive
                              ? "text-foreground"
                              : "text-foreground/80 hover:text-foreground"
                          )
                    )}
                  >
                    <span>{item.label}</span>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )
            }

            const hasGroups = Boolean(item.groups && item.groups.length > 0)
            const isCompactSingleCol = !hasGroups && item.sub_menu.length <= 3
            const panelWidthClass = hasGroups
              ? "w-[780px]"
              : isCompactSingleCol
                ? "w-[360px]"
                : item.sub_menu.length >= 6
                  ? "w-[540px]"
                  : "w-[480px]"

            return (
              <NavigationMenuItem key={key}>
                <NavigationMenuTrigger
                  data-active={isActive ? "true" : undefined}
                  data-inverted={inverted ? "true" : undefined}
                  className={cn(
                    "nav-underline-wipe h-10 rounded-lg px-2.5 text-sm font-semibold tracking-tight whitespace-nowrap transition-colors xl:px-3.5 xl:text-[15px] 2xl:text-base",
                    inverted
                      ? cn(
                          "!bg-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:!bg-white/15 hover:!text-white focus:!bg-white/15 focus:!text-white data-popup-open:!bg-white/20 data-popup-open:!text-white data-open:!bg-white/20 data-open:!text-white",
                          isActive ? "!text-white" : "!text-white/90"
                        )
                      : cn(
                          "bg-transparent hover:bg-muted/60 data-popup-open:bg-muted/60 data-open:bg-muted/60",
                          isActive
                            ? "text-foreground"
                            : "text-foreground/80 hover:text-foreground"
                        )
                  )}
                >
                  {item.label}
                </NavigationMenuTrigger>

                <NavigationMenuContent className="p-3.5">
                  <div className={cn("grid gap-3", panelWidthClass)}>
                    {/* 顶部总览直达条 */}
                    {item.overview_label && (
                      <a
                        href={formatLocalizedUrl(lang, item.base_path)}
                        className="group/overview flex items-center justify-between rounded-lg border border-border/60 bg-muted/40 px-3.5 py-2.5 transition-colors hover:bg-muted"
                      >
                        <div className="flex items-center gap-2">
                          <Sparkles className="size-4 shrink-0 text-primary" />
                          <span className="text-sm font-semibold text-foreground">
                            {item.overview_label}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors group-hover/overview:text-foreground">
                          <span>{lang === "zh" ? "查看全部" : "View All"}</span>
                          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/overview:translate-x-0.5" />
                        </span>
                      </a>
                    )}

                    {/* 分组双栏面板（Products：左栏 7 种装订方式 + 右栏 10 个高频书刊品类） */}
                    {hasGroups && item.groups ? (
                      <div className="grid grid-cols-12 gap-3.5">
                        {item.groups.map((group, gIdx) => {
                          const isWideRight = gIdx === 1
                          const dotClass =
                            group.accent === "amber"
                              ? "bg-amber-500/80"
                              : "bg-primary/70"

                          return (
                            <div
                              key={gIdx}
                              className={cn(
                                "flex flex-col justify-between rounded-xl border border-border/70 bg-muted/20 p-3.5",
                                isWideRight ? "col-span-7" : "col-span-5"
                              )}
                            >
                              <div className="flex flex-col gap-2">
                                <div className="flex items-center justify-between border-b border-border/50 px-1 pb-2">
                                  <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                    {group.title}
                                  </span>
                                  <span className="text-[11px] text-muted-foreground/80">
                                    {group.items.length}{" "}
                                    {lang === "zh" ? "项" : "Items"}
                                  </span>
                                </div>

                                <div
                                  className={cn(
                                    "grid gap-1",
                                    isWideRight ? "grid-cols-2" : "grid-cols-1"
                                  )}
                                >
                                  {group.items.map((sub, sIdx) => (
                                    <a
                                      key={sIdx}
                                      href={formatSubUrl(sub, item.base_path)}
                                      className="group/sub flex items-center justify-between rounded-md px-2.5 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
                                    >
                                      <span className="flex items-center gap-2">
                                        <span
                                          className={cn(
                                            "size-1.5 shrink-0 rounded-full",
                                            dotClass
                                          )}
                                        />
                                        <span>{sub.label}</span>
                                      </span>
                                      <ArrowRight className="size-3 text-muted-foreground opacity-0 transition-all duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:opacity-100" />
                                    </a>
                                  ))}
                                </div>
                              </div>

                              {group.footer_link && (
                                <div className="mt-3 border-t border-border/40 px-1 pt-2.5">
                                  <a
                                    href={formatLocalizedUrl(
                                      lang,
                                      group.footer_link.url
                                    )}
                                    className="group/more inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                                  >
                                    <span>{group.footer_link.label}</span>
                                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/more:translate-x-0.5" />
                                  </a>
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      /* 单组面板（Services / Help / Company） */
                      <div
                        className={cn(
                          "grid gap-1.5",
                          isCompactSingleCol ? "grid-cols-1" : "grid-cols-2"
                        )}
                      >
                        {item.sub_menu.map((sub, sIdx) => (
                          <a
                            key={sIdx}
                            href={formatSubUrl(sub, item.base_path)}
                            className="group/sub flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
                          >
                            <span className="flex items-center gap-2">
                              <span className="size-1.5 shrink-0 rounded-full bg-primary/70" />
                              <span>{sub.label}</span>
                            </span>
                            <ArrowRight className="size-3.5 text-muted-foreground opacity-0 transition-all duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:opacity-100" />
                          </a>
                        ))}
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
  )
}
