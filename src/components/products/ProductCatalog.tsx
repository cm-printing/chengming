"use client"

import * as React from "react"
import { SlidersHorizontal, RotateCcw, X } from "lucide-react"
import { PagefindAutocompleteInput } from "@/components/common/PagefindAutocompleteInput"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
import { SidebarProvider } from "@/components/ui/sidebar"
import { ProductCard } from "./ProductCard"
import {
  ProductFilterSidebar,
  ProductFilterContent,
  type CategoryOption,
  type ProjectOption,
  type TagOption,
} from "./ProductFilterSidebar"
import { parseEntryId, type Lang } from "@/lib/meta"
import type { ProductEntry } from "@/lib/content"
import { NativeSelect, NativeSelectOption } from "../ui/native-select"

export type { CategoryOption, ProjectOption, TagOption }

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

  // 计算分页
  const totalPages = Math.ceil(filteredProducts.length / pageSize) || 1
  const paginatedProducts = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredProducts.slice(start, start + pageSize)
  }, [filteredProducts, currentPage, pageSize])

  // 重置全部筛选条件
  const handleReset = () => {
    setSelectedCategory("all")
    setSelectedProject("all")
    setSelectedTags([])
    setSearchQuery("")
    setSortBy("default")
    setCurrentPage(1)
  }

  // 统计活跃筛选条件数量
  const activeFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedProject !== "all" ? 1 : 0) +
    selectedTags.length +
    (searchQuery.trim() !== "" ? 1 : 0) +
    (sortBy !== "default" ? 1 : 0)

  // 抽屉专属统计 (仅分类、项目和标签)
  const activeDrawerFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedProject !== "all" ? 1 : 0) +
    selectedTags.length

  // 分页号码数组计算
  const pageNumbers = React.useMemo(() => {
    const pages: (number | "ellipsis")[] = []
    if (totalPages <= 7) {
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

  const filterProps = {
    lang,
    categories,
    projects,
    tags,
    totalProductsCount: initialProducts.length,
    selectedCategory,
    setSelectedCategory: (cat: string) => {
      setSelectedCategory(cat)
      setCurrentPage(1)
    },
    selectedProject,
    setSelectedProject: (proj: string) => {
      setSelectedProject(proj)
      setCurrentPage(1)
    },
    selectedTags,
    toggleTag: (t: string) => {
      toggleTag(t)
      setCurrentPage(1)
    },
    clearTags: () => {
      setSelectedTags([])
      setCurrentPage(1)
    },
    searchQuery,
    setSearchQuery: (q: string) => {
      setSearchQuery(q)
      setCurrentPage(1)
    },
    sortBy,
    setSortBy: (s: string) => {
      setSortBy(s)
      setCurrentPage(1)
    },
    activeFiltersCount,
    handleReset,
    categoryOpen,
    setCategoryOpen,
    projectOpen,
    setProjectOpen,
    tagsOpen,
    setTagsOpen,
  }

  return (
    <div className="flex flex-col gap-6">
      {/* 移动端与平板端 (< lg) 粘性工具条：全宽、单行、与全局保持一致 */}
      <div className="sticky top-16 z-30 -mx-4 flex items-center gap-2.5 border-b border-border/80 bg-background/95 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
        {/* 1. 筛选 Sheet 触发按钮 */}
        <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
          <SheetTrigger
            render={
              <Button
                variant={activeDrawerFiltersCount > 0 ? "default" : "outline"}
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
            className="flex w-[320px] flex-col p-0 sm:w-95"
          >
            <SheetHeader className="border-b border-border p-4 text-left">
              <SheetTitle className="text-base font-bold text-foreground">
                {lang === "zh" ? "产品分类与参数筛选" : "Filter Products"}
              </SheetTitle>
            </SheetHeader>
            <div className="flex-1 [scrollbar-width:none] overflow-y-auto p-4 [&::-webkit-scrollbar]:hidden">
              <ProductFilterContent {...filterProps} />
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

        {/* 2. 搜索框 */}
        <div className="flex-1">
          <PagefindAutocompleteInput
            lang={lang}
            filterType="product"
            value={searchQuery}
            onChange={(val) => {
              setSearchQuery(val)
              setCurrentPage(1)
            }}
            placeholder={
              lang === "zh"
                ? "搜索产品、SKU或工艺..."
                : "Search products or SKU..."
            }
          />
        </div>

        {/* 垂直分割线 */}
        <div className="h-5 w-px shrink-0 bg-border/70" aria-hidden="true" />

        {/* 3. 排序下拉框 */}
        <NativeSelect
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value)
            setCurrentPage(1)
          }}
          aria-label={lang === "zh" ? "排序方式" : "Sort By"}
        >
          <NativeSelectOption value="default">
            {lang === "zh" ? "默认排序" : "Default"}
          </NativeSelectOption>
          <NativeSelectOption value="title-asc">
            {lang === "zh" ? "名称 (A-Z)" : "Title (A-Z)"}
          </NativeSelectOption>
          <NativeSelectOption value="title-desc">
            {lang === "zh" ? "名称 (Z-A)" : "Title (Z-A)"}
          </NativeSelectOption>
          <NativeSelectOption value="pages-desc">
            {lang === "zh" ? "页数多到少" : "Pages ↓"}
          </NativeSelectOption>
        </NativeSelect>
      </div>

      {/* 桌面端 (>= lg): 基于 Shadcn Sidebar 构建的标准侧边栏系统 */}
      <SidebarProvider defaultOpen={true}>
        <div className="flex w-full items-start gap-6 lg:gap-8">
          {/* 左侧 Shadcn Sticky 筛选侧边栏 */}
          <ProductFilterSidebar {...filterProps} />

          {/* 右侧产品展示与操作区 */}
          <main className="flex min-w-0 flex-1 flex-col gap-5">
            {/* 活跃筛选气泡展示区 (仅在有活跃筛选时展示) */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-2">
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
                        onClick={() => {
                          setSearchQuery("")
                          setCurrentPage(1)
                        }}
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
                        onClick={() => {
                          setSortBy("default")
                          setCurrentPage(1)
                        }}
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
                        onClick={() => {
                          setSelectedCategory("all")
                          setCurrentPage(1)
                        }}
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
                        onClick={() => {
                          setSelectedProject("all")
                          setCurrentPage(1)
                        }}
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
                        onClick={() => {
                          toggleTag(tag)
                          setCurrentPage(1)
                        }}
                      />
                    </Badge>
                  ))}

                  <Button variant="secondary" size="xs" onClick={handleReset}>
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
                  {paginatedProducts.map((product, idx) => {
                    const { slug } = parseEntryId(product.id)
                    return (
                      <ProductCard
                        key={slug}
                        lang={lang}
                        product={product}
                        categoryName={categoryMap[product.data.category]}
                        priority={currentPage === 1 && idx === 0}
                        loading={currentPage === 1 && idx < 4 ? "eager" : "lazy"}
                      />
                    )
                  })}
                </div>
              )}
            </div>

            {/* 紧凑型分页控制系统 */}
            {totalPages > 1 && (
              <div className="flex justify-center border-t border-border/60 pt-8 pb-4">
                <Pagination>
                  <PaginationContent className="gap-1">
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
      </SidebarProvider>
    </div>
  )
}
