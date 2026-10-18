"use client"

import * as React from "react"
import { Search, X, Newspaper } from "lucide-react"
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
import { ArticleCard } from "./ArticleCard"
import { parseEntryId, type Lang } from "@/lib/meta"
import type { ArticleEntry } from "@/lib/content"

export interface InsightCategoryOption {
  slug: string
  title: string
  count: number
}

export interface InsightCatalogProps {
  lang: Lang
  articles: ArticleEntry[]
  categories: InsightCategoryOption[]
  categoryMap: Record<string, string>
}

export function InsightCatalog({
  lang,
  articles,
  categories,
  categoryMap,
}: InsightCatalogProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")
  const [searchQuery, setSearchQuery] = React.useState<string>("")
  const [currentPage, setCurrentPage] = React.useState<number>(1)
  const pageSize = 9

  const filteredArticles = React.useMemo(() => {
    let list = articles

    if (selectedCategory !== "all") {
      list = list.filter((a) => a.data.category === selectedCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      list = list.filter((a) => {
        const titleMatch = a.data.title.toLowerCase().includes(q)
        const descMatch = a.data.description?.toLowerCase().includes(q)
        const tagMatch = a.data.tags?.some((t) => t.toLowerCase().includes(q))
        return titleMatch || descMatch || tagMatch
      })
    }

    return list
  }, [articles, selectedCategory, searchQuery])

  React.useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / pageSize))
  const paginatedArticles = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredArticles.slice(start, start + pageSize)
  }, [filteredArticles, currentPage, pageSize])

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
    const element = document.getElementById("insight-catalog-grid")
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const handleReset = () => {
    setSelectedCategory("all")
    setSearchQuery("")
    setCurrentPage(1)
  }

  return (
    <div className="flex flex-col gap-8">
      {/* 分类筛选与搜索栏 */}
      <div className="flex flex-col gap-4 rounded-xl border border-border/80 bg-card p-4 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Newspaper className="size-4 text-primary" />
            <h2 className="text-base font-bold text-foreground">
              {lang === "zh" ? "技术与行业动态专栏" : "Topics & Technical Insights"}
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">
            {lang === "zh"
              ? `显示 ${filteredArticles.length} 篇 / 共 ${articles.length} 篇专栏`
              : `Showing ${filteredArticles.length} of ${articles.length} articles`}
          </span>
        </div>

        {/* 分类药丸 */}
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
            {lang === "zh" ? "全部文章" : "All Articles"} ({articles.length})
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

        {/* 搜索框 */}
        <div className="pt-2 border-t border-border/40 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "zh"
                  ? "搜索文章标题、技术关键词、标签..."
                  : "Search articles by title, keywords, or tags..."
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
        </div>
      </div>

      {/* 文章网格 */}
      <div id="insight-catalog-grid" className="scroll-mt-24">
        {paginatedArticles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/80 p-12 text-center flex flex-col items-center justify-center gap-3">
            <p className="text-sm text-muted-foreground">
              {lang === "zh"
                ? "未检索到匹配当前条件的内容。"
                : "No articles found matching your criteria."}
            </p>
            <Button variant="outline" size="sm" onClick={handleReset}>
              {lang === "zh" ? "清空搜索条件" : "Clear Filters"}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedArticles.map((article) => {
              const { slug } = parseEntryId(article.id)
              return (
                <ArticleCard
                  key={slug}
                  lang={lang}
                  article={article}
                  categoryName={categoryMap[article.data.category]}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* 分页控制 */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border/60">
          <span className="text-xs text-muted-foreground">
            {lang === "zh"
              ? `第 ${currentPage} 页 / 共 ${totalPages} 页`
              : `Page ${currentPage} of ${totalPages}`}
          </span>

          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#insight-catalog-grid"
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
                      href="#insight-catalog-grid"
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
                  href="#insight-catalog-grid"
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
