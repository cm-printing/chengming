"use client"

import * as React from "react"
import { Cpu } from "lucide-react"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { MachineCard } from "./MachineCard"
import { parseEntryId, type Lang } from "@/lib/meta"
import type { MachineEntry } from "@/lib/content"

export interface MachineCategoryOption {
  slug: string
  title: string
  count: number
}

export interface MachineCatalogProps {
  lang: Lang
  machines: MachineEntry[]
  categories: MachineCategoryOption[]
  categoryMap: Record<string, string>
}

export function MachineCatalog({
  lang,
  machines,
  categories,
  categoryMap,
}: MachineCatalogProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")
  const [currentPage, setCurrentPage] = React.useState<number>(1)
  // 每页 12 台：可整除 2 列、3 列、4 列响应式网格
  const pageSize = 12

  // 纯分类筛选（移除搜索框，只保留分类切换药丸）
  const filteredMachines = React.useMemo(() => {
    if (selectedCategory === "all") {
      return machines
    }
    return machines.filter((m) => m.data.category === selectedCategory)
  }, [machines, selectedCategory])

  React.useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory])

  const totalPages = Math.max(1, Math.ceil(filteredMachines.length / pageSize))
  const paginatedMachines = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredMachines.slice(start, start + pageSize)
  }, [filteredMachines, currentPage, pageSize])

  // 参考 Product 和 Insight 的多页码智能省略分页器逻辑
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
    const element = document.getElementById("machine-catalog-grid")
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {/* 筛选交互区 (分类切换药丸/按钮，移除搜索框，字体适度放大) */}
      <div className="flex flex-col gap-4 rounded-xl border border-border/80 bg-card p-5 shadow-2xs sm:p-6">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="size-4 text-primary" />
            <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {lang === "zh" ? "按设备工艺分类筛选" : "Browse by Machinery Category"}
            </h2>
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            {lang === "zh"
              ? `共 ${filteredMachines.length} 台设备`
              : `${filteredMachines.length} units`}
          </span>
        </div>

        {/* 分类药丸按钮列表 */}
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
            {lang === "zh" ? "全部机台" : "All Machines"} ({machines.length})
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

      {/* 机台网格：响应式 2 列 (默认) -> 3 列 (lg) -> 4 列 (xl) */}
      <div id="machine-catalog-grid" className="scroll-mt-24">
        {paginatedMachines.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/80 p-12 text-center">
            <p className="text-base text-muted-foreground">
              {lang === "zh"
                ? "当前分类暂未检索到机台设备。"
                : "No machines found in this category."}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              {lang === "zh" ? "查看全部机台" : "View All Machines"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedMachines.map((machine) => {
              const { slug } = parseEntryId(machine.id)
              return (
                <MachineCard
                  key={slug}
                  lang={lang}
                  machine={machine}
                  categoryName={categoryMap[machine.data.category]}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* 分页控制：参考 Product 和 Insight 样式，完全居中，移除冗余提示文本 */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center border-t border-border/60 pt-8">
          <Pagination className="mx-auto w-auto">
            <PaginationContent className="flex-wrap justify-center">
              <PaginationItem>
                <PaginationPrevious
                  href="#machine-catalog-grid"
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
                      href="#machine-catalog-grid"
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
                  href="#machine-catalog-grid"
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
