"use client"

import * as React from "react"
import { Sun, Moon, Monitor, Check, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu"

import { cn } from "@/lib/utils"
import type { Lang } from "@/lib/meta"

export type ThemeMode = "system" | "light" | "dark"

export interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
  showChevron?: boolean
  variant?: "ghost" | "outline"
  inverted?: boolean
  lang?: Lang
}

export function ThemeToggle({
  className,
  showLabel = false,
  showChevron,
  variant,
  inverted = false,
  lang = "zh",
}: ThemeToggleProps) {
  const resolvedVariant = variant ?? (showLabel ? "outline" : "ghost")
  const shouldShowChevron = showChevron ?? showLabel
  const [themeMode, setThemeMode] = React.useState<ThemeMode>("system")
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    let saved: ThemeMode = "system"
    try {
      saved = (localStorage.getItem("theme") as ThemeMode) || "system"
    } catch (e) {}

    setThemeMode(saved)

    const mql = window.matchMedia("(prefers-color-scheme: dark)")
    const handleSystemChange = (e: MediaQueryListEvent) => {
      const cur = (localStorage.getItem("theme") as ThemeMode) || "system"
      if (cur === "system") {
        document.documentElement.classList.toggle("dark", e.matches)
      }
    }

    mql.addEventListener("change", handleSystemChange)
    return () => mql.removeEventListener("change", handleSystemChange)
  }, [])

  const handleSelectTheme = (mode: ThemeMode) => {
    try {
      localStorage.setItem("theme", mode)
    } catch (e) {}
    setThemeMode(mode)

    let isDark = false
    if (mode === "dark") {
      isDark = true
    } else if (mode === "light") {
      isDark = false
    } else {
      isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    }

    document.documentElement.classList.toggle("dark", isDark)
  }

  // Current Icon
  const CurrentIcon = !mounted
    ? Sun
    : themeMode === "system"
      ? Monitor
      : themeMode === "dark"
        ? Moon
        : Sun

  const getLabel = () => {
    if (themeMode === "dark") return lang === "en" ? "Dark" : "深色"
    if (themeMode === "light") return lang === "en" ? "Light" : "浅色"
    return lang === "en" ? "System" : "系统"
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant={resolvedVariant}
            size={showLabel ? "default" : "icon"}
            aria-label="切换网站主题外观 / Toggle theme"
            className={cn(
              !showLabel && "size-9 xl:size-10",
              inverted &&
                (resolvedVariant === "ghost"
                  ? "!bg-transparent !text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:!bg-white/15 hover:!text-white focus:!bg-white/15 focus:!text-white"
                  : "!border-white/30 !bg-black/25 !text-white backdrop-blur-xs hover:!bg-black/45 hover:!text-white"),
              className
            )}
          />
        }
      >
        <CurrentIcon
          className={cn(
            showLabel ? "size-4 shrink-0" : "size-4.5 shrink-0",
            inverted ? "text-white" : "text-foreground"
          )}
        />
        {showLabel && <span>{getLabel()}</span>}
        {shouldShowChevron && (
          <ChevronDown
            className={cn(
              "size-3 opacity-70",
              inverted ? "text-white/80" : "text-muted-foreground"
            )}
          />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36 p-1">
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => handleSelectTheme("light")}
            className="flex cursor-pointer items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <Sun className="size-3.5 text-foreground" />
              <span>{lang === "en" ? "Light Mode" : "浅色模式"}</span>
            </div>
            {themeMode === "light" && (
              <Check className="size-3.5 shrink-0 text-primary" />
            )}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => handleSelectTheme("dark")}
            className="flex cursor-pointer items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <Moon className="size-3.5 text-foreground" />
              <span>{lang === "en" ? "Dark Mode" : "深色模式"}</span>
            </div>
            {themeMode === "dark" && (
              <Check className="size-3.5 shrink-0 text-primary" />
            )}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => handleSelectTheme("system")}
            className="flex cursor-pointer items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <Monitor className="size-3.5 text-foreground" />
              <span>{lang === "en" ? "System Mode" : "系统模式"}</span>
            </div>
            {themeMode === "system" && (
              <Check className="size-3.5 shrink-0 text-primary" />
            )}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
