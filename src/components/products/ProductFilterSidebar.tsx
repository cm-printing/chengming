"use client"

import * as React from "react"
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
      <div className="flex h-8 items-center justify-between border-b border-border/70 pb-3">
        <div className="flex items-center gap-2 font-bold text-foreground">
          <SlidersHorizontal className="size-4 shrink-0 text-primary" />
          <span className="text-sm font-bold">
            {lang === "zh" ? "综合属性筛选" : "Filter Products"}
          </span>
        </div>
        <div className="flex h-8 shrink-0 items-center">
          {activeFiltersCount > 0 ? (
            <Button
              type="button"
              variant="secondary"
              size="xs"
              onClick={handleReset}
              className="h-7 cursor-pointer gap-1.5 rounded-md border border-border bg-secondary px-2.5 text-xs text-secondary-foreground shadow-2xs hover:bg-secondary/80"
            >
              <RotateCcw className="size-3" />
              <span>{lang === "zh" ? "重置" : "Reset"}</span>
            </Button>
          ) : (
            <div className="h-7" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* 搜索框 */}
      <div className="flex flex-col gap-1.5 pt-1">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <Search className="size-3 text-primary" />
          <span>{lang === "zh" ? "产品关键词搜索" : "Search Products"}</span>
        </label>
        <PagefindAutocompleteInput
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
        <div className="flex items-center justify-between text-xs font-semibold text-foreground/80">
          <div className="flex h-9 items-center gap-1.5">
            <SlidersHorizontal className="size-3 text-primary" />
            <span>{lang === "zh" ? "排序方式" : "Sort By"}</span>
          </div>
          {sortBy !== "default" && (
            <button
              type="button"
              onClick={() => setSortBy("default")}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground shadow-2xs transition-colors hover:bg-secondary/80"
            >
              <X className="size-3" />
              <span>{lang === "zh" ? "默认" : "Reset"}</span>
            </button>
          )}
        </div>
        <NativeSelect
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label={lang === "zh" ? "排序方式" : "Sort By"}
          className="w-full"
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
        <div className="flex items-center justify-between text-xs font-semibold text-foreground/80">
          <CollapsibleTrigger className="group flex flex-1 cursor-pointer items-center gap-1.5 py-1 text-left text-foreground transition-colors hover:text-primary">
            <BookOpen className="size-3.5 shrink-0 text-primary" />
            <span className="font-semibold">
              {lang === "zh" ? "装订与工艺分类" : "Binding Style"}
            </span>
            <ChevronDown
              className={cn(
                "ml-auto size-3.5 shrink-0 text-muted-foreground transition-transform duration-200",
                categoryOpen && "rotate-180"
              )}
            />
          </CollapsibleTrigger>
          {selectedCategory !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground shadow-2xs transition-colors hover:bg-secondary/80"
            >
              <X className="size-3" />
              <span>{lang === "zh" ? "清除" : "Clear"}</span>
            </button>
          )}
        </div>
        <CollapsibleContent>
          <div className="flex flex-col gap-1 pt-1">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition-colors",
                selectedCategory === "all"
                  ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <span>{lang === "zh" ? "全部装订分类" : "All Categories"}</span>
              <span className="text-[10px] opacity-80">
                {totalProductsCount}
              </span>
            </button>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.slug
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition-colors",
                    isSelected
                      ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <span className="truncate pr-2">{cat.title}</span>
                  <span className="shrink-0 text-[10px] opacity-80">
                    {cat.count}
                  </span>
                </button>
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
          <div className="flex items-center justify-between text-xs font-semibold text-foreground/80">
            <CollapsibleTrigger className="group flex flex-1 cursor-pointer items-center gap-1.5 py-1 text-left text-foreground transition-colors hover:text-primary">
              <FolderGit2 className="size-3.5 shrink-0 text-primary" />
              <span className="font-semibold">
                {lang === "zh" ? "所属重点项目" : "Project Series"}
              </span>
              <ChevronDown
                className={cn(
                  "ml-auto size-3.5 shrink-0 text-muted-foreground transition-transform duration-200",
                  projectOpen && "rotate-180"
                )}
              />
            </CollapsibleTrigger>
            {selectedProject !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedProject("all")}
                className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground shadow-2xs transition-colors hover:bg-secondary/80"
              >
                <X className="size-3" />
                <span>{lang === "zh" ? "清除" : "Clear"}</span>
              </button>
            )}
          </div>
          <CollapsibleContent>
            <div className="flex flex-col gap-1 pt-1">
              <button
                type="button"
                onClick={() => setSelectedProject("all")}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition-colors",
                  selectedProject === "all"
                    ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <span>{lang === "zh" ? "全部项目" : "All Projects"}</span>
                <span className="text-[10px] opacity-80">
                  {totalProductsCount}
                </span>
              </button>
              {projects.map((proj) => {
                const isSelected = selectedProject === proj.slug
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => setSelectedProject(proj.slug)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition-colors",
                      isSelected
                        ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span className="truncate pr-2">{proj.title}</span>
                    <span className="shrink-0 text-[10px] opacity-80">
                      {proj.count}
                    </span>
                  </button>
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
          <div className="flex items-center justify-between text-xs font-semibold text-foreground/80">
            <CollapsibleTrigger className="group flex flex-1 cursor-pointer items-center gap-1.5 py-1 text-left text-foreground transition-colors hover:text-primary">
              <Tag className="size-3.5 shrink-0 text-primary" />
              <span className="font-semibold">
                {lang === "zh" ? "核心工艺标签" : "Process Tags"}
              </span>
              <ChevronDown
                className={cn(
                  "ml-auto size-3.5 shrink-0 text-muted-foreground transition-transform duration-200",
                  tagsOpen && "rotate-180"
                )}
              />
            </CollapsibleTrigger>
            {selectedTags.length > 0 && (
              <button
                type="button"
                onClick={clearTags}
                className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground shadow-2xs transition-colors hover:bg-secondary/80"
              >
                <X className="size-3" />
                <span>{lang === "zh" ? "清空" : "Clear"}</span>
              </button>
            )}
          </div>
          <CollapsibleContent>
            <div className="flex [scrollbar-width:none] flex-wrap gap-1.5 pt-1 [&::-webkit-scrollbar]:hidden">
              {tags.map((t) => {
                const active = selectedTags.includes(t.tag)
                return (
                  <button
                    key={t.tag}
                    type="button"
                    onClick={() => toggleTag(t.tag)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs transition-all",
                      active
                        ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                        : "border border-border/80 bg-background text-muted-foreground hover:border-primary/50 hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {active && <Check className="size-3" />}
                    <span>{t.tag}</span>
                    <span className="text-[10px] opacity-70">({t.count})</span>
                  </button>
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
          "hidden w-72 shrink-0 select-none lg:flex xl:w-80",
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
