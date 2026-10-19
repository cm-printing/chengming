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

export type ThemeMode = "system" | "light" | "dark"

interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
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
    if (themeMode === "dark") return "深色"
    if (themeMode === "light") return "浅色"
    return "系统"
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            className={cn(
              "h-9 gap-1.5 px-2.5 text-xs font-medium text-foreground/80 hover:text-foreground",
              className
            )}
            aria-label="切换网站主题外观"
          />
        }
      >
        <CurrentIcon className="size-4 shrink-0 text-foreground" />
        {showLabel && <span>{getLabel()}</span>}
        <ChevronDown className="size-3 text-muted-foreground opacity-70" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36 p-1">
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => handleSelectTheme("light")}
            className="flex items-center justify-between cursor-pointer text-xs"
          >
            <div className="flex items-center gap-2">
              <Sun className="size-3.5 text-foreground" />
              <span>浅色模式</span>
            </div>
            {themeMode === "light" && (
              <Check className="size-3.5 text-primary shrink-0" />
            )}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => handleSelectTheme("dark")}
            className="flex items-center justify-between cursor-pointer text-xs"
          >
            <div className="flex items-center gap-2">
              <Moon className="size-3.5 text-foreground" />
              <span>深色模式</span>
            </div>
            {themeMode === "dark" && (
              <Check className="size-3.5 text-primary shrink-0" />
            )}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => handleSelectTheme("system")}
            className="flex items-center justify-between cursor-pointer text-xs"
          >
            <div className="flex items-center gap-2">
              <Monitor className="size-3.5 text-foreground" />
              <span>系统模式</span>
            </div>
            {themeMode === "system" && (
              <Check className="size-3.5 text-primary shrink-0" />
            )}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
