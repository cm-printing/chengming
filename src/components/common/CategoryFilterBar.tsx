import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export interface CategoryFilterItem {
  slug: string
  title: string
  count?: number
}

export interface CategoryFilterBarProps {
  lang: string
  title: string
  icon?: React.ReactNode
  totalCount?: number
  allLabel?: string
  categories: CategoryFilterItem[]
  selectedCategory: string
  onSelectCategory: (slug: string) => void
  className?: string
}

export function CategoryFilterBar({
  lang,
  title,
  icon,
  totalCount,
  allLabel,
  categories,
  selectedCategory,
  onSelectCategory,
  className,
}: CategoryFilterBarProps) {
  const defaultAllLabel = allLabel || (lang === "zh" ? "全部" : "All")

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-2xs sm:p-5",
        className
      )}
    >
      {/* 头部标题与统计 */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
            {title}
          </h2>
        </div>
        {totalCount !== undefined && (
          <span className="text-xs font-medium text-muted-foreground sm:text-sm">
            {lang === "zh" ? `共 ${totalCount} 项` : `${totalCount} items`}
          </span>
        )}
      </div>

      {/* 语义化 Tabs 分类切换栏 (支持下划线动画与高亮指示) */}
      <nav
        role="tablist"
        aria-label={title}
        className="flex flex-wrap items-center gap-1 pt-0.5 sm:gap-1.5"
      >
        {/* 全部 选项 */}
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => onSelectCategory("all")}
          className={cn(
            "group/tab relative inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
            selectedCategory === "all"
              ? "bg-primary/10 font-bold text-primary"
              : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
          )}
        >
          <span className="relative">
            {defaultAllLabel}
            {/* 下划线动画指示条 */}
            <span
              className={cn(
                "absolute inset-x-0 -bottom-1 h-[2px] transition-transform duration-300 ease-out",
                selectedCategory === "all"
                  ? "origin-center scale-x-100 bg-primary"
                  : "origin-right scale-x-0 bg-primary/80 group-hover/tab:origin-left group-hover/tab:scale-x-100"
              )}
              aria-hidden="true"
            />
          </span>
          {totalCount !== undefined && (
            <Badge
              variant="secondary"
              className={cn(
                "px-1.5 py-0 font-mono text-xs transition-colors",
                selectedCategory === "all"
                  ? "border-primary/30 bg-primary/20 text-primary"
                  : "bg-muted text-muted-foreground group-hover/tab:text-foreground"
              )}
            >
              {totalCount}
            </Badge>
          )}
        </button>

        {/* 各分类项 */}
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.slug
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(cat.slug)}
              className={cn(
                "group/tab relative inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                isSelected
                  ? "bg-primary/10 font-bold text-primary"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              )}
            >
              <span className="relative">
                {cat.title}
                {/* 下划线动画指示条 */}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-1 h-[2px] transition-transform duration-300 ease-out",
                    isSelected
                      ? "origin-center scale-x-100 bg-primary"
                      : "origin-right scale-x-0 bg-primary/80 group-hover/tab:origin-left group-hover/tab:scale-x-100"
                  )}
                  aria-hidden="true"
                />
              </span>
              {cat.count !== undefined && (
                <Badge
                  variant="secondary"
                  className={cn(
                    "px-1.5 py-0 font-mono text-xs transition-colors",
                    isSelected
                      ? "border-primary/30 bg-primary/20 text-primary"
                      : "bg-muted text-muted-foreground group-hover/tab:text-foreground"
                  )}
                >
                  {cat.count}
                </Badge>
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
