"use client"

import { Check } from "lucide-react"
import type { Lang } from "@/lib/meta"
import { formatLocalizedUrl } from "@/lib/nav"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface LanguageSwitcherProps {
  lang: Lang
  currentPath: string
  inverted?: boolean
  size?: "desktop" | "mobile"
  className?: string
}

/**
 * 极简无边框语言切换下拉（仅展示 ZH / EN 缩写，无下箭头与地球图标）
 */
export function LanguageSwitcher({
  lang,
  currentPath,
  inverted = false,
  size = "desktop",
  className,
}: LanguageSwitcherProps) {
  const handleLangNavigate = (targetLang: Lang) => {
    window.location.href = formatLocalizedUrl(targetLang, currentPath)
  }

  const isMobile = size === "mobile"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size={isMobile ? "sm" : "default"}
            aria-label={
              lang === "zh" ? "选择语言 (Select Language)" : "Select Language"
            }
            className={cn(
              isMobile
                ? "h-9 min-w-9 px-2 text-xs font-semibold tracking-wider uppercase"
                : "h-9 min-w-9 px-2 text-sm font-semibold tracking-wider uppercase xl:h-10 xl:min-w-10 xl:px-2.5",
              inverted
                ? "!bg-transparent !text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:!bg-white/15 hover:!text-white focus:!bg-white/15 focus:!text-white"
                : "text-foreground/85 hover:text-foreground",
              className
            )}
          />
        }
      >
        <span>{lang === "zh" ? "ZH" : "EN"}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className={cn("p-1", isMobile ? "w-28" : "w-36")}
      >
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => handleLangNavigate("zh")}
            className="flex cursor-pointer items-center justify-between text-sm"
          >
            <span>{isMobile ? "中文" : "简体中文"}</span>
            {lang === "zh" && (
              <Check className="size-3.5 shrink-0 text-primary" />
            )}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => handleLangNavigate("en")}
            className="flex cursor-pointer items-center justify-between text-sm"
          >
            <span>English</span>
            {lang === "en" && (
              <Check className="size-3.5 shrink-0 text-primary" />
            )}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
