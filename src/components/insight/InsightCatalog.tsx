"use client"

import * as React from "react"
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
  const [currentPage, setCurrentPage] = React.useState<number>(1)
  // 每页 12 篇：整除 2 列、3 列、4 列响应式网格
  const pageSize = 12

  // 纯分类筛选（移除搜索功能）
  const filteredArticles = React.useMemo(() => {
    if (selectedCategory === "all") {
      return articles
    }
    return articles.filter((a) => a.data.category === selectedCategory)
  }, [articles, selectedCategory])

  React.useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory])

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / pageSize))
  const paginatedArticles = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredArticles.slice(start, start + pageSize)
  }, [filteredArticles, currentPage, pageSize])

  // 参考 Product 的多页码智能省略分页器逻辑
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
    const element = document.getElementById("insight-catalog-grid")
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {/* 分类筛选工具栏 (圆角边框包裹，无搜索框，字体放大) */}
      <div className="flex flex-col gap-4 rounded-xl border border-border/80 bg-card p-5 shadow-2xs sm:p-6">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
            {lang === "zh" ? "技术与行业动态专栏" : "Topics & Technical Insights"}
          </h2>
          <span className="text-sm font-medium text-muted-foreground">
            {lang === "zh" ? `共 ${filteredArticles.length} 篇` : `${filteredArticles.length} articles`}
          </span>
        </div>

        {/* 分类切换药丸按钮 */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-all shadow-2xs ${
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
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm transition-all shadow-2xs ${
                  isSelected
                    ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                    : "border border-border/80 bg-background font-medium text-muted-foreground hover:border-primary/50 hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat.title} ({cat.count})
              </button>
            )
          })}
        </div>
      </div>

      {/* 文章网格：响应式 2 列 (默认) -> 3 列 (lg) -> 4 列 (xl) */}
      <div id="insight-catalog-grid" className="scroll-mt-24">
        {paginatedArticles.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/80 p-12 text-center">
            <p className="text-base text-muted-foreground">
              {lang === "zh"
                ? "当前分类暂无文章发布。"
                : "No articles found in this category."}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="mt-2 inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              {lang === "zh" ? "查看全部文章" : "View All Articles"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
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

      {/* 分页控制：参考 Product 样式，完全居中，移除冗余提示文本 */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center border-t border-border/60 pt-8">
          <Pagination className="mx-auto w-auto">
            <PaginationContent className="flex-wrap justify-center">
              <PaginationItem>
                <PaginationPrevious
                  href="#insight-catalog-grid"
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
    </div>
  )
}
