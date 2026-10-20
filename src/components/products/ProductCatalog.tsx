"use client"

import * as React from "react"
import {
  Search,
  X,
  SlidersHorizontal,
  BookOpen,
  FolderGit2,
  Tag,
  Check,
  RotateCcw,
  ChevronDown,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { ProductCard } from "./ProductCard"
import { parseEntryId, type Lang } from "@/lib/meta"
import type { ProductEntry } from "@/lib/content"
import { cn } from "@/lib/utils"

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

export interface ProductCatalogProps {
  lang: Lang
  initialProducts: ProductEntry[]
  categories: CategoryOption[]
  projects: ProjectOption[]
  tags: TagOption[]
  categoryMap: Record<string, string>
  projectMap?: Record<string, string>
}

export function ProductCatalog({
  lang,
  initialProducts,
  categories,
  projects,
  tags,
  categoryMap,
  projectMap = {},
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")
  const [selectedProject, setSelectedProject] = React.useState<string>("all")
  const [selectedTags, setSelectedTags] = React.useState<string[]>([])
  const [searchQuery, setSearchQuery] = React.useState<string>("")
  const [sortBy, setSortBy] = React.useState<string>("default")
  const [currentPage, setCurrentPage] = React.useState<number>(1)
  const [mobileSheetOpen, setMobileSheetOpen] = React.useState<boolean>(false)
  const [categoryOpen, setCategoryOpen] = React.useState<boolean>(true)
  const [projectOpen, setProjectOpen] = React.useState<boolean>(true)
  const [tagsOpen, setTagsOpen] = React.useState<boolean>(true)
  const pageSize = 16

  // 切换 Tag 选中状态
  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  // 过滤产品列表
  const filteredProducts = React.useMemo(() => {
    let list = initialProducts

    if (selectedCategory !== "all") {
      list = list.filter((item) => item.data.category === selectedCategory)
    }

    if (selectedProject !== "all") {
      list = list.filter((item) => item.data.project === selectedProject)
    }

    if (selectedTags.length > 0) {
      list = list.filter((item) =>
        selectedTags.every((t) => item.data.tags?.includes(t))
      )
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      list = list.filter((item) => {
        const titleMatch = item.data.title.toLowerCase().includes(q)
        const skuMatch = item.data.sku?.toLowerCase().includes(q)
        const descMatch = item.data.description?.toLowerCase().includes(q)
        const tagMatch = item.data.tags?.some((t) =>
          t.toLowerCase().includes(q)
        )
        return titleMatch || skuMatch || descMatch || tagMatch
      })
    }

    // 排序
    const sorted = [...list]
    if (sortBy === "title-asc") {
      sorted.sort((a, b) => a.data.title.localeCompare(b.data.title))
    } else if (sortBy === "title-desc") {
      sorted.sort((a, b) => b.data.title.localeCompare(a.data.title))
    } else if (sortBy === "pages-desc") {
      sorted.sort(
        (a, b) =>
          (b.data.specs?.page_count ?? 0) - (a.data.specs?.page_count ?? 0)
      )
    } else {
      // 默认按 SKU 升序
      sorted.sort((a, b) =>
        (a.data.sku || a.data.title).localeCompare(b.data.sku || b.data.title)
      )
    }

    return sorted
  }, [
    initialProducts,
    selectedCategory,
    selectedProject,
    selectedTags,
    searchQuery,
    sortBy,
  ])

  // 当筛选条件变更时重置回第一页
  React.useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, selectedProject, selectedTags, searchQuery, sortBy])

  // 活跃抽屉过滤项数量（用于移动端 Sheet 触发按钮角标）
  const activeDrawerFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedProject !== "all" ? 1 : 0) +
    selectedTags.length

  // 总活跃筛选条件（包含关键词搜索与排序）
  const activeFiltersCount =
    activeDrawerFiltersCount +
    (searchQuery.trim() !== "" ? 1 : 0) +
    (sortBy !== "default" ? 1 : 0)

  const handleReset = () => {
    setSelectedCategory("all")
    setSelectedProject("all")
    setSelectedTags([])
    setSearchQuery("")
    setSortBy("default")
    setCurrentPage(1)
  }

  // 分页计算
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize))
  const paginatedProducts = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredProducts.slice(start, start + pageSize)
  }, [filteredProducts, currentPage, pageSize])

  // 生成页码列表 (展示更多连续数字页码，方便用户快速跨页跳转)
  const pageNumbers = React.useMemo(() => {
    const pages: (number | "ellipsis")[] = []
    if (totalPages <= 9) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (currentPage <= 5) {
        for (let i = 1; i <= 7; i++) pages.push(i)
        pages.push("ellipsis")
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 4) {
        pages.push(1)
        pages.push("ellipsis")
        for (let i = totalPages - 6; i <= totalPages; i++) pages.push(i)
      } else {
        pages.push(1)
        pages.push("ellipsis")
        for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i)
        pages.push("ellipsis")
        pages.push(totalPages)
      }
    }
    return pages
  }, [currentPage, totalPages])

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    const element = document.getElementById("product-catalog-grid")
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  // 封装统一的筛选面板内容组件 (供桌面端侧边栏与移动端 Sheet 抽屉双向复用)
  const FilterContent = (
    <div className="flex flex-col gap-5 text-sm">
      {/* 头部状态与重置 (固定高度 h-8 与重置按钮严格一致，杜绝按钮显隐引起的布局位移) */}
      <div className="box-content flex h-8 items-center justify-between border-b border-border/70 pb-3">
        <div className="flex h-8 items-center gap-2 font-bold text-foreground">
          <SlidersHorizontal className="size-4 shrink-0 text-primary" />
          <span className="text-sm leading-none font-bold">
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
              className="h-8 cursor-pointer gap-1.5 rounded-md border border-border bg-secondary px-2.5 text-sm text-secondary-foreground shadow-2xs hover:bg-secondary/80"
            >
              <RotateCcw className="size-3" />
              <span>{lang === "zh" ? "重置" : "Reset"}</span>
            </Button>
          ) : (
            <div className="h-8" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* 搜索框 (在 lg 及以上桌面端筛选栏中展示) */}
      <div className="hidden flex-col gap-1.5 pt-1 lg:flex">
        <label className="flex items-center gap-1.5 text-sm font-semibold text-foreground/80">
          <Search className="size-3.5 text-primary" />
          <span>{lang === "zh" ? "产品关键词搜索" : "Search Products"}</span>
        </label>
        <div className="relative">
          <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === "zh"
                ? "搜索产品、SKU或工艺..."
                : "Search products or SKU..."
            }
            className="h-8 bg-background pr-7 pl-8 text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-3" />
            </button>
          )}
        </div>
      </div>

      {/* 排序方式 (在筛选栏内部展示) */}
      <div className="flex flex-col gap-1.5 border-t border-border/50 pt-1">
        <div className="flex items-center justify-between text-sm font-semibold text-foreground/80">
          <div className="flex items-center gap-1.5">
            <SlidersHorizontal className="size-3.5 text-primary" />
            <span>{lang === "zh" ? "排序方式" : "Sort By"}</span>
          </div>
          {sortBy !== "default" && (
            <button
              type="button"
              onClick={() => setSortBy("default")}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground shadow-2xs transition-colors hover:bg-secondary/80"
            >
              <X className="size-3" />
              <span>{lang === "zh" ? "默认" : "Reset"}</span>
            </button>
          )}
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="h-8 w-full cursor-pointer rounded-md border border-border bg-background px-2.5 text-sm text-foreground outline-none focus:border-primary"
        >
          <option value="default">
            {lang === "zh" ? "默认 (SKU 升序)" : "Default (SKU Asc)"}
          </option>
          <option value="title-asc">
            {lang === "zh" ? "产品名称 (A - Z)" : "Title (A - Z)"}
          </option>
          <option value="title-desc">
            {lang === "zh" ? "产品名称 (Z - A)" : "Title (Z - A)"}
          </option>
          <option value="pages-desc">
            {lang === "zh" ? "印制页数从多到少" : "Page Count ↓"}
          </option>
        </select>
      </div>

      {/* 1. 装订与工艺分类 (Category) - 可折叠模块 */}
      <Collapsible
        open={categoryOpen}
        onOpenChange={setCategoryOpen}
        className="flex flex-col gap-2.5 border-t border-border/50 pt-4"
      >
        <div className="flex items-center justify-between text-sm font-semibold text-foreground/80">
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
              className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground shadow-2xs transition-colors hover:bg-secondary/80"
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
                {initialProducts.length}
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

      {/* 2. 所属项目案例 (Projects) - 可折叠模块，全部展示（无滚动条） */}
      {projects && projects.length > 0 && (
        <Collapsible
          open={projectOpen}
          onOpenChange={setProjectOpen}
          className="flex flex-col gap-2.5 border-t border-border/50 pt-4"
        >
          <div className="flex items-center justify-between text-sm font-semibold text-foreground/80">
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
                className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground shadow-2xs transition-colors hover:bg-secondary/80"
              >
                <X className="size-3" />
                <span>{lang === "zh" ? "清除" : "Clear"}</span>
              </button>
            )}
          </div>
          <CollapsibleContent>
            {/* 全部展示，不限高度，无内部滚动条 */}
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
                  {initialProducts.length}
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
          className="flex flex-col gap-2.5 border-t border-border/50 pt-4"
        >
          <div className="flex items-center justify-between text-sm font-semibold text-foreground/80">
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
                onClick={() => setSelectedTags([])}
                className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground shadow-2xs transition-colors hover:bg-secondary/80"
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
                      "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-sm transition-all",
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

  return (
    <div className="flex flex-col gap-6">
      {/* 移动端与平板端 (< lg) 粘性工具条：全宽、去掉外层边框卡片、用分割线分开 */}
      <div className="sticky top-16 z-30 -mx-4 flex items-center gap-2.5 border-b border-border/80 bg-background/95 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
        {/* 1. 筛选 Sheet 触发按钮 (位于搜索栏左侧) */}
        <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
          <SheetTrigger
            render={
              <Button
                variant={activeDrawerFiltersCount > 0 ? "default" : "outline"}
                className="h-9 shrink-0 gap-1.5 px-3 text-sm font-medium"
              />
            }
          >
            <SlidersHorizontal className="size-3.5" />
            <span>{lang === "zh" ? "筛选" : "Filters"}</span>
            {activeDrawerFiltersCount > 0 && (
              <span className="flex size-4 items-center justify-center rounded-full bg-background text-[10px] font-bold text-primary">
                {activeDrawerFiltersCount}
              </span>
            )}
          </SheetTrigger>
          <SheetContent
            side="right"
            className="flex w-[320px] flex-col p-0 sm:w-[380px]"
          >
            <SheetHeader className="border-b border-border p-4 text-left">
              <SheetTitle className="text-base font-bold text-foreground">
                {lang === "zh" ? "产品分类与参数筛选" : "Filter Products"}
              </SheetTitle>
            </SheetHeader>
            <div className="flex-1 [scrollbar-width:none] overflow-y-auto p-4 [&::-webkit-scrollbar]:hidden">
              {FilterContent}
            </div>
            <SheetFooter className="flex flex-row items-center justify-between gap-3 border-t border-border bg-muted/30 p-4">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleReset}
                className="w-1/2 gap-1.5 border border-border shadow-2xs"
              >
                <RotateCcw className="size-3.5" />
                <span>{lang === "zh" ? "重置筛选" : "Reset"}</span>
              </Button>
              <SheetClose
                render={
                  <Button
                    size="sm"
                    className="w-1/2"
                    onClick={() => setMobileSheetOpen(false)}
                  />
                }
              >
                {lang === "zh" ? "确认" : "Done"}
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        {/* 垂直分割线 */}
        <div className="h-5 w-px shrink-0 bg-border/70" aria-hidden="true" />

        {/* 2. 搜索框 (占用剩余空间) */}
        <div className="relative min-w-0 flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === "zh"
                ? "搜索产品、SKU或工艺..."
                : "Search products or SKU..."
            }
            className="h-9 w-full bg-background pr-8 pl-9 text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* 垂直分割线 */}
        <div className="h-5 w-px shrink-0 bg-border/70" aria-hidden="true" />

        {/* 3. 排序下拉框 (位于搜索框右侧) */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label={lang === "zh" ? "排序方式" : "Sort By"}
          className="h-9 max-w-[105px] shrink-0 cursor-pointer rounded-md border border-border bg-background px-2 text-sm font-medium text-foreground shadow-2xs outline-none focus:border-primary sm:max-w-[130px]"
        >
          <option value="default">
            {lang === "zh" ? "默认排序" : "Default"}
          </option>
          <option value="title-asc">
            {lang === "zh" ? "名称 (A-Z)" : "Title (A-Z)"}
          </option>
          <option value="title-desc">
            {lang === "zh" ? "名称 (Z-A)" : "Title (Z-A)"}
          </option>
          <option value="pages-desc">
            {lang === "zh" ? "页数多到少" : "Pages ↓"}
          </option>
        </select>
      </div>

      {/* 桌面端 (>= lg): 5 列栅格布局 (筛选栏占 1 列，产品卡片占 4 列) */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
        {/* 左侧筛选侧边栏 (用 border 包裹，有符合主题的 rounded-xl 圆角，隐藏滑动条) */}
        <aside className="sticky top-20 z-20 hidden max-h-[calc(100vh-6rem)] [scrollbar-width:none] flex-col overflow-y-auto rounded-xl border border-border/80 bg-card p-4 shadow-2xs lg:flex [&::-webkit-scrollbar]:hidden">
          {FilterContent}
        </aside>

        {/* 右侧产品展示与操作区 (占 4/5 比例) */}
        <main className="flex flex-col gap-5 lg:col-span-4">
          {/* 活跃筛选气泡展示区 (仅在有活跃筛选时展示) */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-2">
              {/* 活跃筛选气泡展示区 */}
              <div className="flex flex-wrap items-center gap-1.5 text-sm">
                <span className="text-muted-foreground">
                  {lang === "zh" ? "当前筛选：" : "Active Filters:"}
                </span>

                {searchQuery.trim() !== "" && (
                  <Badge
                    variant="secondary"
                    className="gap-1 px-2 py-0.5 text-sm font-normal"
                  >
                    <span>"{searchQuery}"</span>
                    <X
                      className="size-3 cursor-pointer opacity-70 hover:opacity-100"
                      onClick={() => setSearchQuery("")}
                    />
                  </Badge>
                )}

                {sortBy !== "default" && (
                  <Badge
                    variant="secondary"
                    className="gap-1 px-2 py-0.5 text-sm font-normal"
                  >
                    <span>
                      {sortBy === "title-asc"
                        ? "A - Z"
                        : sortBy === "title-desc"
                          ? "Z - A"
                          : lang === "zh"
                            ? "P数从多到少"
                            : "Pages ↓"}
                    </span>
                    <X
                      className="size-3 cursor-pointer opacity-70 hover:opacity-100"
                      onClick={() => setSortBy("default")}
                    />
                  </Badge>
                )}

                {selectedCategory !== "all" && (
                  <Badge
                    variant="secondary"
                    className="gap-1 px-2 py-0.5 text-sm font-normal"
                  >
                    <span>
                      {categoryMap[selectedCategory] || selectedCategory}
                    </span>
                    <X
                      className="size-3 cursor-pointer opacity-70 hover:opacity-100"
                      onClick={() => setSelectedCategory("all")}
                    />
                  </Badge>
                )}

                {selectedProject !== "all" && (
                  <Badge
                    variant="secondary"
                    className="gap-1 px-2 py-0.5 text-sm font-normal"
                  >
                    <span>
                      {projectMap[selectedProject] || selectedProject}
                    </span>
                    <X
                      className="size-3 cursor-pointer opacity-70 hover:opacity-100"
                      onClick={() => setSelectedProject("all")}
                    />
                  </Badge>
                )}

                {selectedTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="gap-1 px-2 py-0.5 text-sm font-normal"
                  >
                    <span>{tag}</span>
                    <X
                      className="size-3 cursor-pointer opacity-70 hover:opacity-100"
                      onClick={() => toggleTag(tag)}
                    />
                  </Badge>
                ))}

                <Button
                  type="button"
                  variant="secondary"
                  size="xs"
                  onClick={handleReset}
                  className="h-6 cursor-pointer gap-1 rounded-md border border-border bg-secondary text-[11px] text-secondary-foreground shadow-2xs hover:bg-secondary/80"
                >
                  <RotateCcw className="size-3" />
                  <span>{lang === "zh" ? "清空全部" : "Clear all"}</span>
                </Button>
              </div>
            </div>
          )}

          {/* 响应式产品网格：默认 2 列，lg 为 3 列，xl 为 4 列 */}
          <div id="product-catalog-grid" className="scroll-mt-24">
            {paginatedProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/80 bg-muted/10 p-12 text-center">
                <p className="text-sm text-muted-foreground">
                  {lang === "zh"
                    ? "未检索到匹配当前条件的产品。您可以尝试调整关键词或重置筛选。"
                    : "No products found matching your current filter criteria."}
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleReset}
                  className="gap-1.5 border border-border shadow-2xs"
                >
                  <RotateCcw className="size-3.5" />
                  <span>
                    {lang === "zh" ? "清空搜索条件" : "Clear Filters"}
                  </span>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                {paginatedProducts.map((product) => {
                  const { slug } = parseEntryId(product.id)
                  return (
                    <ProductCard
                      key={slug}
                      lang={lang}
                      product={product}
                      categoryName={categoryMap[product.data.category]}
                    />
                  )
                })}
              </div>
            )}
          </div>

          {/* 分页控制栏 (Shadcn UI Pagination) */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center border-t border-border/60 pt-8">
              <Pagination className="mx-auto w-auto">
                <PaginationContent className="flex-wrap justify-center">
                  <PaginationItem>
                    <PaginationPrevious
                      href="#product-catalog-grid"
                      text={lang === "zh" ? "上一页" : "Previous"}
                      onClick={(e) => {
                        e.preventDefault()
                        handlePageChange(currentPage - 1)
                      }}
                      className={
                        currentPage <= 1
                          ? "pointer-events-none opacity-40"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>

                  {pageNumbers.map((p, idx) => {
                    if (p === "ellipsis") {
                      return (
                        <PaginationItem key={`ellipsis-${idx}`}>
                          <PaginationEllipsis />
                        </PaginationItem>
                      )
                    }

                    const pageNum = p as number
                    const isActive = pageNum === currentPage
                    return (
                      <PaginationItem key={pageNum}>
                        <PaginationLink
                          href="#product-catalog-grid"
                          isActive={isActive}
                          onClick={(e) => {
                            e.preventDefault()
                            handlePageChange(pageNum)
                          }}
                          className="cursor-pointer"
                        >
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>
                    )
                  })}

                  <PaginationItem>
                    <PaginationNext
                      href="#product-catalog-grid"
                      text={lang === "zh" ? "下一页" : "Next"}
                      onClick={(e) => {
                        e.preventDefault()
                        handlePageChange(currentPage + 1)
                      }}
                      className={
                        currentPage >= totalPages
                          ? "pointer-events-none opacity-40"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
