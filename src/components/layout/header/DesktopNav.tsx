"use client"

import * as React from "react"
import { formatLocalizedUrl, type MenuItem } from "@/lib/nav"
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
import { DesktopDropdownPanel } from "./DesktopDropdownPanels"

export interface DesktopNavProps {
  lang: Lang
  currentPath: string
  menu: MenuItem[]
  inverted?: boolean
  anchorRef?: React.RefObject<HTMLElement | null>
  onMenuOpenChange?: (open: boolean) => void
}

/**
 * PC 端居中导航组件
 * - 一级菜单保持现状（居中 5 项 + 纯 CSS 2px 左进左出下划线）
 * - 二级菜单 100% 复刻 Shadcnblocks navbar10 全宽贴顶多版式面板（anchored to Header）
 */
export function DesktopNav({
  lang,
  currentPath,
  menu,
  inverted = false,
  anchorRef,
  onMenuOpenChange,
}: DesktopNavProps) {
  return (
    <nav
      aria-label={lang === "zh" ? "主导航" : "Main navigation"}
      className="hidden items-center lg:flex xl:justify-self-center"
    >
      <NavigationMenu
        fullWidth
        anchor={anchorRef}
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

                <NavigationMenuContent className="w-full p-0">
                  <DesktopDropdownPanel lang={lang} item={item} />
                </NavigationMenuContent>
              </NavigationMenuItem>
            )
          })}
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  )
}
