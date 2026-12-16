"use client"

import {
  SlidersHorizontal,
  RotateCcw,
  Search,
  X,
  BookOpen,
  FolderGit2,
  Tag,
  ChevronDown,
  Check,
} from "lucide-react"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"
import { Sidebar, SidebarContent } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { PagefindAutocompleteInput } from "@/components/common/PagefindAutocompleteInput"

export interface CategoryOption {
  slug: string
  title: string
  count: number
}

export interface ProjectOption {
  slug: string
  title: string
  count: number
}

export interface TagOption {
  tag: string
  count: number
}

export interface ProductFilterProps {
  lang: Lang
  categories: CategoryOption[]
  projects: ProjectOption[]
  tags: TagOption[]
  totalProductsCount: number
  selectedCategory: string
  setSelectedCategory: (cat: string) => void
  selectedProject: string
  setSelectedProject: (proj: string) => void
  selectedTags: string[]
  toggleTag: (tag: string) => void
  clearTags: () => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  sortBy: string
  setSortBy: (sort: string) => void
  activeFiltersCount: number
  handleReset: () => void
  categoryOpen: boolean
  setCategoryOpen: (open: boolean) => void
  projectOpen: boolean
  setProjectOpen: (open: boolean) => void
  tagsOpen: boolean
  setTagsOpen: (open: boolean) => void
}

/**
 * 核心筛选表单内容 (用于桌面端 Sidebar 与移动端 Sheet 抽屉双向复用)
 * 全面采用 Shadcn UI Button 组件，字体最小保持为 sm，列表项支持下划线滑动动画
 */
export function ProductFilterContent({
  lang,
  categories,
  projects,
  tags,
  totalProductsCount,
  selectedCategory,
  setSelectedCategory,
  selectedProject,
  setSelectedProject,
  selectedTags,
  toggleTag,
  clearTags,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  activeFiltersCount,
  handleReset,
  categoryOpen,
  setCategoryOpen,
  projectOpen,
  setProjectOpen,
  tagsOpen,
  setTagsOpen,
}: ProductFilterProps) {
  return (
    <div className="flex flex-col gap-4 text-sm">
      {/* 头部状态与重置 */}
      <div className="flex h-8 items-center justify-between gap-2 border-b border-border/70 pb-3">
        <div className="flex min-w-0 items-center gap-1.5 font-bold text-foreground">
          <SlidersHorizontal className="size-4 shrink-0 text-primary" />
          <span className="truncate text-sm font-bold whitespace-nowrap">
            {lang === "zh" ? "属性筛选" : "Filters"}
          </span>
        </div>
        <div className="flex h-7 shrink-0 items-center">
          {activeFiltersCount > 0 ? (
            <Button
              type="button"
              variant="secondary"
              size="xs"
              onClick={handleReset}
              className="h-6 cursor-pointer gap-1 rounded-md border border-border bg-secondary px-2 text-xs text-secondary-foreground shadow-2xs hover:bg-secondary/80"
            >
              <RotateCcw className="size-3" />
              <span>{lang === "zh" ? "重置" : "Reset"}</span>
            </Button>
          ) : (
            <div className="h-6" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* 搜索框 */}
      <div className="flex flex-col gap-1.5 pt-1">
        <label
          htmlFor="product-search-input"
          className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground"
        >
          <Search className="size-3.5 text-primary" />
          <span>{lang === "zh" ? "产品关键词搜索" : "Search Products"}</span>
        </label>
        <PagefindAutocompleteInput
          id="product-search-input"
          lang={lang}
          filterType="product"
          value={searchQuery}
          onChange={(val) => setSearchQuery(val)}
          placeholder={
            lang === "zh"
              ? "搜索产品、SKU或工艺..."
              : "Search products or SKU..."
          }
        />
      </div>

      {/* 排序方式 */}
      <div className="flex flex-col gap-1.5 border-t border-border/50 pt-2.5">
        <div className="flex items-center justify-between text-sm font-semibold text-foreground/80">
          <div className="flex h-8 items-center gap-1.5">
            <SlidersHorizontal className="size-3.5 text-primary" />
            <span>{lang === "zh" ? "排序方式" : "Sort By"}</span>
          </div>
          {sortBy !== "default" && (
            <Button
              type="button"
              variant="secondary"
              size="xs"
              onClick={() => setSortBy("default")}
              className="h-6 cursor-pointer gap-1 rounded-md border border-border bg-secondary px-2 text-sm font-medium text-secondary-foreground shadow-2xs hover:bg-secondary/80"
            >
              <X className="size-3" />
              <span>{lang === "zh" ? "默认" : "Reset"}</span>
            </Button>
          )}
        </div>
        <NativeSelect
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label={lang === "zh" ? "排序方式" : "Sort By"}
          className="w-full text-sm"
        >
          <NativeSelectOption value="default">
            {lang === "zh" ? "默认 (SKU 升序)" : "Default (SKU Asc)"}
          </NativeSelectOption>
          <NativeSelectOption value="title-asc">
            {lang === "zh" ? "产品名称 (A - Z)" : "Title (A - Z)"}
          </NativeSelectOption>
          <NativeSelectOption value="title-desc">
            {lang === "zh" ? "产品名称 (Z - A)" : "Title (Z - A)"}
          </NativeSelectOption>
          <NativeSelectOption value="pages-desc">
            {lang === "zh" ? "印制页数从多到少" : "Page Count ↓"}
          </NativeSelectOption>
        </NativeSelect>
      </div>

      {/* 1. 装订与工艺分类 (Category) - 可折叠模块 */}
      <Collapsible
        open={categoryOpen}
        onOpenChange={setCategoryOpen}
        className="flex flex-col gap-2 border-t border-border/50 pt-3"
      >
        <div className="flex items-center justify-between gap-1 text-sm font-semibold text-foreground/80">
          <CollapsibleTrigger className="group flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 py-1 text-left text-foreground transition-colors hover:text-primary">
            <BookOpen className="size-4 shrink-0 text-primary" />
            <span className="truncate text-sm font-semibold whitespace-nowrap">
              {lang === "zh" ? "装订分类" : "Binding Style"}
            </span>
            <ChevronDown
              className={cn(
                "ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                categoryOpen && "rotate-180"
              )}
            />
          </CollapsibleTrigger>
          {selectedCategory !== "all" && (
            <Button
              type="button"
              variant="secondary"
              size="xs"
              onClick={() => setSelectedCategory("all")}
              className="ml-1 h-6 shrink-0 cursor-pointer gap-1 rounded-md border border-border bg-secondary px-1.5 text-xs font-medium text-secondary-foreground shadow-2xs hover:bg-secondary/80"
            >
              <X className="size-3" />
              <span>{lang === "zh" ? "清除" : "Clear"}</span>
            </Button>
          )}
        </div>
        <CollapsibleContent>
          <div className="flex flex-col gap-1 pt-1">
            <Button
              type="button"
              variant={selectedCategory === "all" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "h-9 w-full cursor-pointer justify-between px-3 text-sm font-medium transition-colors",
                selectedCategory === "all"
                  ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              )}
            >
              <span className="truncate pr-2">
                <span
                  className={cn(
                    selectedCategory !== "all" && "link-underline-slide"
                  )}
                >
                  {lang === "zh" ? "全部装订分类" : "All Categories"}
                </span>
              </span>
              <span
                className={cn(
                  "shrink-0 font-mono text-sm",
                  selectedCategory === "all"
                    ? "font-semibold text-primary-foreground/90"
                    : "text-muted-foreground"
                )}
              >
                {totalProductsCount}
              </span>
            </Button>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.slug
              return (
                <Button
                  key={cat.slug}
                  type="button"
                  variant={isSelected ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "h-9 w-full cursor-pointer justify-between px-3 text-sm font-medium transition-colors",
                    isSelected
                      ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  )}
                >
                  <span className="truncate pr-2">
                    <span className={cn(!isSelected && "link-underline-slide")}>
                      {cat.title}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 font-mono text-sm",
                      isSelected
                        ? "font-semibold text-primary-foreground/90"
                        : "text-muted-foreground"
                    )}
                  >
                    {cat.count}
                  </span>
                </Button>
              )
            })}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* 2. 所属项目案例 (Projects) - 可折叠模块 */}
      {projects && projects.length > 0 && (
        <Collapsible
          open={projectOpen}
          onOpenChange={setProjectOpen}
          className="flex flex-col gap-2 border-t border-border/50 pt-3"
        >
          <div className="flex items-center justify-between text-sm font-semibold text-foreground/80">
            <CollapsibleTrigger className="group flex flex-1 cursor-pointer items-center gap-1.5 py-1 text-left text-foreground transition-colors hover:text-primary">
              <FolderGit2 className="size-4 shrink-0 text-primary" />
              <span className="text-sm font-semibold">
                {lang === "zh" ? "所属重点项目" : "Project Series"}
              </span>
              <ChevronDown
                className={cn(
                  "ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                  projectOpen && "rotate-180"
                )}
              />
            </CollapsibleTrigger>
            {selectedProject !== "all" && (
              <Button
                type="button"
                variant="secondary"
                size="xs"
                onClick={() => setSelectedProject("all")}
                className="ml-2 h-6 cursor-pointer gap-1 rounded-md border border-border bg-secondary px-2 text-sm font-medium text-secondary-foreground shadow-2xs hover:bg-secondary/80"
              >
                <X className="size-3" />
                <span>{lang === "zh" ? "清除" : "Clear"}</span>
              </Button>
            )}
          </div>
          <CollapsibleContent>
            <div className="flex flex-col gap-1 pt-1">
              <Button
                type="button"
                variant={selectedProject === "all" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedProject("all")}
                className={cn(
                  "h-9 w-full cursor-pointer justify-between px-3 text-sm font-medium transition-colors",
                  selectedProject === "all"
                    ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                )}
              >
                <span className="truncate pr-2">
                  <span
                    className={cn(
                      selectedProject !== "all" && "link-underline-slide"
                    )}
                  >
                    {lang === "zh" ? "全部项目" : "All Projects"}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 font-mono text-sm",
                    selectedProject === "all"
                      ? "font-semibold text-primary-foreground/90"
                      : "text-muted-foreground"
                  )}
                >
                  {totalProductsCount}
                </span>
              </Button>
              {projects.map((proj) => {
                const isSelected = selectedProject === proj.slug
                return (
                  <Button
                    key={proj.slug}
                    type="button"
                    variant={isSelected ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedProject(proj.slug)}
                    className={cn(
                      "h-9 w-full cursor-pointer justify-between px-3 text-sm font-medium transition-colors",
                      isSelected
                        ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                    )}
                  >
                    <span className="truncate pr-2">
                      <span
                        className={cn(!isSelected && "link-underline-slide")}
                      >
                        {proj.title}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "shrink-0 font-mono text-sm",
                        isSelected
                          ? "font-semibold text-primary-foreground/90"
                          : "text-muted-foreground"
                      )}
                    >
                      {proj.count}
                    </span>
                  </Button>
                )
              })}
            </div>
          </CollapsibleContent>
        </Collapsible>
      )}

      {/* 3. 核心工艺标签 (Tags) - 可折叠模块 */}
      {tags && tags.length > 0 && (
        <Collapsible
          open={tagsOpen}
          onOpenChange={setTagsOpen}
          className="flex flex-col gap-2 border-t border-border/50 pt-3"
        >
          <div className="flex items-center justify-between text-sm font-semibold text-foreground/80">
            <CollapsibleTrigger className="group flex flex-1 cursor-pointer items-center gap-1.5 py-1 text-left text-foreground transition-colors hover:text-primary">
              <Tag className="size-4 shrink-0 text-primary" />
              <span className="text-sm font-semibold">
                {lang === "zh" ? "核心工艺标签" : "Process Tags"}
              </span>
              <ChevronDown
                className={cn(
                  "ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                  tagsOpen && "rotate-180"
                )}
              />
            </CollapsibleTrigger>
            {selectedTags.length > 0 && (
              <Button
                type="button"
                variant="secondary"
                size="xs"
                onClick={clearTags}
                className="ml-2 h-6 cursor-pointer gap-1 rounded-md border border-border bg-secondary px-2 text-sm font-medium text-secondary-foreground shadow-2xs hover:bg-secondary/80"
              >
                <X className="size-3" />
                <span>{lang === "zh" ? "清空" : "Clear"}</span>
              </Button>
            )}
          </div>
          <CollapsibleContent>
            <div className="flex [scrollbar-width:none] flex-wrap gap-2 pt-1 [&::-webkit-scrollbar]:hidden">
              {tags.map((t) => {
                const active = selectedTags.includes(t.tag)
                return (
                  <Button
                    key={t.tag}
                    type="button"
                    variant={active ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleTag(t.tag)}
                    className={cn(
                      "h-8 cursor-pointer gap-1.5 rounded-md px-3 text-sm font-medium transition-all",
                      active
                        ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                        : "border-border/80 bg-background text-muted-foreground hover:border-primary/50 hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {active && <Check className="size-3.5" />}
                    <span>{t.tag}</span>
                    <span className="font-mono text-sm opacity-80">
                      ({t.count})
                    </span>
                  </Button>
                )
              })}
            </div>
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  )
}

/**
 * 桌面端 Shadcn Sticky Sidebar 侧边栏
 */
export function ProductFilterSidebar(
  props: ProductFilterProps & { className?: string }
) {
  const { className, ...filterProps } = props

  return (
    <TooltipProvider>
      <Sidebar
        variant="sticky"
        className={cn(
          "hidden w-full min-w-0 select-none lg:flex",
          className
        )}
      >
        <SidebarContent className="[scrollbar-width:none] overflow-y-auto p-3 [&::-webkit-scrollbar]:hidden">
          <ProductFilterContent {...filterProps} />
        </SidebarContent>
      </Sidebar>
    </TooltipProvider>
  )
}
