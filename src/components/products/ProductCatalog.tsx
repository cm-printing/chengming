"use client"

import * as React from "react"
import { Search, X, SlidersHorizontal, BookOpen } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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

export interface CategoryOption {
  slug: string
  title: string
  count: number
}

export interface ProductCatalogProps {
  lang: Lang
  initialProducts: ProductEntry[]
  categories: CategoryOption[]
  categoryMap: Record<string, string>
}

export function ProductCatalog({
  lang,
  initialProducts,
  categories,
  categoryMap,
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")
  const [searchQuery, setSearchQuery] = React.useState<string>("")
  const [sortBy, setSortBy] = React.useState<string>("default")
  const [currentPage, setCurrentPage] = React.useState<number>(1)
  const pageSize = 16

  // 过滤产品列表
  const filteredProducts = React.useMemo(() => {
    let list = initialProducts

    if (selectedCategory !== "all") {
      list = list.filter((item) => item.data.category === selectedCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      list = list.filter((item) => {
        const titleMatch = item.data.title.toLowerCase().includes(q)
        const skuMatch = item.data.sku?.toLowerCase().includes(q)
        const descMatch = item.data.description?.toLowerCase().includes(q)
        const tagMatch = item.data.tags?.some((t) => t.toLowerCase().includes(q))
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
      sorted.sort((a, b) => (b.data.specs?.page_count ?? 0) - (a.data.specs?.page_count ?? 0))
    } else {
      // 默认按 SKU 升序
      sorted.sort((a, b) =>
        (a.data.sku || a.data.title).localeCompare(b.data.sku || b.data.title)
      )
    }

    return sorted
  }, [initialProducts, selectedCategory, searchQuery, sortBy])

  // 当筛选条件变更时重置回第一页
  React.useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, searchQuery, sortBy])

  // 分页计算
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize))
  const paginatedProducts = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredProducts.slice(start, start + pageSize)
  }, [filteredProducts, currentPage, pageSize])

  // 生成页码列表
  const pageNumbers = React.useMemo(() => {
    const pages: (number | "ellipsis")[] = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (currentPage > 3) {
        pages.push("ellipsis")
      }
      const start = Math.max(2, currentPage - 1)
      const end = Math.min(totalPages - 1, currentPage + 1)
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      if (currentPage < totalPages - 2) {
        pages.push("ellipsis")
      }
      pages.push(totalPages)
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

  const isFiltered = selectedCategory !== "all" || searchQuery.trim() !== "" || sortBy !== "default"

  const handleReset = () => {
    setSelectedCategory("all")
    setSearchQuery("")
    setSortBy("default")
    setCurrentPage(1)
  }

  return (
    <div className="flex flex-col gap-8">
      {/* 1. 筛选交互区 (React Island) */}
      <div className="flex flex-col gap-4 rounded-xl border border-border/80 bg-card p-4 sm:p-6 shadow-xs">
        {/* 顶部标题与统计 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="size-4 text-primary" />
            <h2 className="text-base font-bold text-foreground">
              {lang === "zh" ? "工艺与装订分类筛选" : "Binding & Finishing Filter"}
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>
              {lang === "zh"
                ? `筛选显示 ${filteredProducts.length} 款 / 共 ${initialProducts.length} 款产品`
                : `Showing ${filteredProducts.length} of ${initialProducts.length} products`}
            </span>
            {isFiltered && (
              <Button
                variant="ghost"
                size="xs"
                onClick={handleReset}
                className="h-6 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                {lang === "zh" ? "重置所有筛选" : "Reset Filters"}
              </Button>
            )}
          </div>
        </div>

        {/* 分类药丸切换栏 */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
              selectedCategory === "all"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "border border-border/80 bg-background text-muted-foreground hover:border-primary/50 hover:bg-muted hover:text-foreground"
            }`}
          >
            {lang === "zh" ? "全部产品" : "All Products"} ({initialProducts.length})
          </button>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                    : "border border-border/80 bg-background text-muted-foreground hover:border-primary/50 hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat.title} ({cat.count})
              </button>
            )
          })}
        </div>

        {/* 搜索框与排序选择器 */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-border/40">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "zh"
                  ? "按产品名、SKU、工艺或标签实时搜索..."
                  : "Search by title, SKU, binding style, or keyword..."
              }
              className="h-9 pl-9 pr-8 text-xs bg-background"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <SlidersHorizontal className="size-3.5" />
              <span>{lang === "zh" ? "排序方式：" : "Sort by:"}</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-9 rounded-md border border-border bg-background px-2.5 py-1 text-xs text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
            >
              <option value="default">{lang === "zh" ? "默认 (SKU 升序)" : "Default (SKU Asc)"}</option>
              <option value="title-asc">{lang === "zh" ? "产品名称 (A - Z)" : "Title (A - Z)"}</option>
              <option value="title-desc">{lang === "zh" ? "产品名称 (Z - A)" : "Title (Z - A)"}</option>
              <option value="pages-desc">{lang === "zh" ? "印制页数从多到少" : "Page Count (High to Low)"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. 响应式产品网格 */}
      <div id="product-catalog-grid" className="scroll-mt-24">
        {paginatedProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/80 p-12 text-center flex flex-col items-center justify-center gap-3">
            <p className="text-sm text-muted-foreground">
              {lang === "zh"
                ? "未检索到匹配当前条件的产品。您可以尝试调整关键词或重置筛选。"
                : "No products found matching your current filter criteria."}
            </p>
            <Button variant="outline" size="sm" onClick={handleReset}>
              {lang === "zh" ? "清空搜索条件" : "Clear Filters"}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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

      {/* 3. 分页控制栏 (Shadcn UI Pagination) */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border/60">
          <span className="text-xs text-muted-foreground">
            {lang === "zh"
              ? `第 ${currentPage} 页 / 共 ${totalPages} 页（每页 ${pageSize} 款）`
              : `Page ${currentPage} of ${totalPages} (${pageSize} per page)`}
          </span>

          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#product-catalog-grid"
                  text={lang === "zh" ? "上一页" : "Previous"}
                  onClick={(e) => {
                    e.preventDefault()
                    handlePageChange(currentPage - 1)
                  }}
                  className={currentPage <= 1 ? "pointer-events-none opacity-40" : "cursor-pointer"}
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
                  className={currentPage >= totalPages ? "pointer-events-none opacity-40" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  )
}
