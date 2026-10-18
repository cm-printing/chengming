"use client"

import * as React from "react"
import { Search, X, Cpu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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
  const [searchQuery, setSearchQuery] = React.useState<string>("")
  const [forSaleOnly, setForSaleOnly] = React.useState<boolean>(false)

  const filteredMachines = React.useMemo(() => {
    let list = machines

    if (selectedCategory !== "all") {
      list = list.filter((m) => m.data.category === selectedCategory)
    }

    if (forSaleOnly) {
      list = list.filter((m) => m.data.for_sale)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      list = list.filter((m) => {
        const titleMatch = m.data.title.toLowerCase().includes(q)
        const brandMatch = m.data.brand?.toLowerCase().includes(q)
        const modelMatch = m.data.specs?.model?.toLowerCase().includes(q)
        const descMatch = m.data.description?.toLowerCase().includes(q)
        return titleMatch || brandMatch || modelMatch || descMatch
      })
    }

    return list
  }, [machines, selectedCategory, forSaleOnly, searchQuery])

  const handleReset = () => {
    setSelectedCategory("all")
    setSearchQuery("")
    setForSaleOnly(false)
  }

  return (
    <div className="flex flex-col gap-8">
      {/* 筛选交互区 */}
      <div className="flex flex-col gap-4 rounded-xl border border-border/80 bg-card p-4 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="size-4 text-primary" />
            <h2 className="text-base font-bold text-foreground">
              {lang === "zh" ? "按设备工艺分类筛选" : "Browse by Machinery Category"}
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">
            {lang === "zh"
              ? `显示 ${filteredMachines.length} 台 / 共 ${machines.length} 台设备`
              : `Showing ${filteredMachines.length} of ${machines.length} units`}
          </span>
        </div>

        {/* 分类药丸与在售状态过滤 */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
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
          <button
            type="button"
            onClick={() => setForSaleOnly(!forSaleOnly)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ml-auto ${
              forSaleOnly
                ? "bg-amber-500 text-white shadow-xs font-semibold"
                : "border border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10"
            }`}
          >
            {lang === "zh" ? "仅看对外转让设备" : "For Sale Only"}
          </button>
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
                  ? "按机型代码、品牌（海德堡/小森/马天尼）、工艺搜索..."
                  : "Search by model code, brand (Heidelberg, Komori...), or specs..."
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

      {/* 机台网格 */}
      <div id="machine-catalog-grid">
        {filteredMachines.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/80 p-12 text-center flex flex-col items-center justify-center gap-3">
            <p className="text-sm text-muted-foreground">
              {lang === "zh"
                ? "未检索到匹配的机台设备。"
                : "No machines found matching your criteria."}
            </p>
            <Button variant="outline" size="sm" onClick={handleReset}>
              {lang === "zh" ? "清空搜索条件" : "Clear Filters"}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMachines.map((machine) => {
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
    </div>
  )
}
