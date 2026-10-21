"use client"

import * as React from "react"
import {
  Search,
  X,
  FileText,
  BookOpen,
  Printer,
  Cpu,
  ArrowRight,
  Sparkles,
  Loader2,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"

export type SearchFilterType = "all" | "product" | "machine" | "insight" | "help"

export interface SearchResultItem {
  url: string
  title: string
  excerpt: string
  type?: string
}

export interface GlobalSearchDialogProps {
  lang: Lang
  defaultFilterType?: SearchFilterType
  triggerVariant?: "header-input" | "header-button" | "inline-button" | "icon" | "custom"
  className?: string
  placeholder?: string
}

export function GlobalSearchDialog({
  lang,
  defaultFilterType = "all",
  triggerVariant = "header-input",
  className,
  placeholder,
}: GlobalSearchDialogProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [activeTab, setActiveTab] = React.useState<SearchFilterType>(defaultFilterType)
  const [results, setResults] = React.useState<SearchResultItem[]>([])
  const [loading, setLoading] = React.useState(false)
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [pagefindInstance, setPagefindInstance] = React.useState<any>(null)
  const [isMac, setIsMac] = React.useState(false)

  // 检测操作系统快捷键标识
  React.useEffect(() => {
    setIsMac(typeof navigator !== "undefined" && /(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent))
  }, [])

  // 监听全局快捷键 (Ctrl+K / ⌘K)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // 重置状态
  React.useEffect(() => {
    if (open) {
      setActiveTab(defaultFilterType)
      setSelectedIndex(0)
    } else {
      setQuery("")
      setResults([])
    }
  }, [open, defaultFilterType])

  // 执行 Pagefind 搜索
  React.useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setLoading(false)
      return
    }

    let isMounted = true
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        let pf = pagefindInstance
        if (!pf) {
          try {
            // @ts-ignore
            const dynamicImport = new Function("url", "return import(url)")
            pf = await dynamicImport("/pagefind/pagefind.js")
            if (pf?.init) {
              await pf.init()
            }
            if (isMounted) setPagefindInstance(pf)
          } catch (e) {
            console.warn("Pagefind index is not available in local dev before build.", e)
            if (isMounted) {
              setResults([])
              setLoading(false)
            }
            return
          }
        }

        const filterOptions: Record<string, string> = {}
        if (activeTab !== "all") {
          filterOptions.type = activeTab
        }

        const searchRes = await pf.search(query, {
          filters: Object.keys(filterOptions).length > 0 ? filterOptions : undefined,
        })

        if (!isMounted) return

        const loadedResults = await Promise.all(
          searchRes.results.slice(0, 10).map(async (r: any) => {
            const data = await r.data()
            return {
              url: data.url,
              title: data.meta?.title || data.url,
              excerpt: data.excerpt || "",
              type: data.filters?.type?.[0] || activeTab,
            }
          })
        )

        if (isMounted) {
          setResults(loadedResults)
          setSelectedIndex(0)
          setLoading(false)
        }
      } catch (err) {
        console.error("Search error:", err)
        if (isMounted) {
          setResults([])
          setLoading(false)
        }
      }
    }, 150)

    return () => {
      isMounted = false
      clearTimeout(timer)
    }
  }, [query, activeTab, pagefindInstance])

  // 键盘列表导航
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0))
    } else if (e.key === "Enter" && results[selectedIndex]) {
      e.preventDefault()
      window.location.href = results[selectedIndex].url
    }
  }

  const tabOptions: Array<{ type: SearchFilterType; label: string }> = [
    { type: "all", label: lang === "zh" ? "全站索引" : "All" },
    { type: "help", label: lang === "zh" ? "帮助文档" : "Help" },
    { type: "insight", label: lang === "zh" ? "技术专栏" : "Insights" },
    { type: "product", label: lang === "zh" ? "产品中心" : "Products" },
    { type: "machine", label: lang === "zh" ? "生产设备" : "Machines" },
  ]

  const resolveBadgeInfo = (type?: string) => {
    switch (type) {
      case "help":
        return { label: lang === "zh" ? "帮助文档" : "Help", class: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30" }
      case "insight":
        return { label: lang === "zh" ? "技术专栏" : "Insight", class: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30" }
      case "product":
        return { label: lang === "zh" ? "产品定制" : "Product", class: "bg-primary/10 text-primary border-primary/30" }
      case "machine":
        return { label: lang === "zh" ? "生产设备" : "Machine", class: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30" }
      default:
        return { label: lang === "zh" ? "内容" : "Doc", class: "bg-muted text-muted-foreground border-border" }
    }
  }

  const resolveIcon = (type?: string) => {
    switch (type) {
      case "help":
        return <FileText className="size-3.5 text-blue-500 shrink-0" />
      case "insight":
        return <BookOpen className="size-3.5 text-emerald-500 shrink-0" />
      case "product":
        return <Printer className="size-3.5 text-primary shrink-0" />
      case "machine":
        return <Cpu className="size-3.5 text-amber-500 shrink-0" />
      default:
        return <Sparkles className="size-3.5 text-muted-foreground shrink-0" />
    }
  }

  return (
    <>
      {/* 触发器视图呈现 */}
      {triggerVariant === "header-input" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "group relative flex h-9 w-44 items-center justify-between rounded-lg border border-border/80 bg-muted/40 px-2.5 text-xs text-muted-foreground shadow-2xs transition-all hover:border-primary/50 hover:bg-muted xl:w-56",
            className
          )}
          aria-label={lang === "zh" ? "全局搜索 (Ctrl+K)" : "Global Search (Ctrl+K)"}
        >
          <div className="flex items-center gap-1.5 truncate">
            <Search className="size-3.5 text-muted-foreground/70 transition-colors group-hover:text-primary" />
            <span className="truncate">
              {placeholder || (lang === "zh" ? "搜索全站内容..." : "Search docs, products...")}
            </span>
          </div>
          <kbd className="pointer-events-none hidden select-none items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground shadow-2xs sm:inline-flex">
            <span>{isMac ? "⌘" : "Ctrl"}</span>
            <span>K</span>
          </kbd>
        </button>
      ) : triggerVariant === "icon" ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => setOpen(true)}
          className={cn("size-8 text-foreground", className)}
          aria-label={lang === "zh" ? "全局搜索" : "Global Search"}
        >
          <Search className="size-4" />
        </Button>
      ) : triggerVariant === "header-button" ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setOpen(true)}
          className={cn("h-8 gap-1.5 px-2.5 text-xs text-muted-foreground", className)}
          aria-label="Search"
        >
          <Search className="size-3.5 text-primary" />
          <span className="hidden sm:inline">{lang === "zh" ? "搜索" : "Search"}</span>
          <kbd className="pointer-events-none ml-1 rounded border border-border bg-muted px-1 text-[9px] font-mono">
            {isMac ? "⌘K" : "Ctrl+K"}
          </kbd>
        </Button>
      ) : (
        <Button
          type="button"
          variant="outline"
          onClick={() => setOpen(true)}
          className={cn("gap-2", className)}
        >
          <Search className="size-4 text-primary" />
          <span>{placeholder || (lang === "zh" ? "快速搜索..." : "Search...")}</span>
          <kbd className="pointer-events-none ml-auto rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
            {isMac ? "⌘K" : "Ctrl+K"}
          </kbd>
        </Button>
      )}

      {/* 搜索对话框弹窗 (Command Dialog) */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="flex max-h-[85vh] w-[95vw] max-w-2xl flex-col gap-0 overflow-hidden p-0 shadow-2xl sm:max-h-[80vh]"
          onKeyDown={handleKeyDown}
        >
          <DialogHeader className="border-b border-border/70 p-3 sm:p-4 pb-2">
            <DialogTitle className="sr-only">
              {lang === "zh" ? "全局搜索" : "Global Search"}
            </DialogTitle>

            {/* 顶栏搜索输入框 */}
            <div className="flex items-center gap-2">
              <Search className="size-4 shrink-0 text-primary" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "zh"
                    ? "搜索全站产品工艺、机台、专栏或帮助文档..."
                    : "Search products, machinery, articles, or help docs..."
                }
                className="h-10 w-full bg-transparent text-sm sm:text-base font-medium text-foreground outline-none placeholder:text-muted-foreground"
              />
              {loading && <Loader2 className="size-4 animate-spin text-primary shrink-0" />}
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {/* 分类过滤药丸 Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/40 mt-2">
              {tabOptions.map((tab) => (
                <button
                  key={tab.type}
                  type="button"
                  onClick={() => setActiveTab(tab.type)}
                  className={cn(
                    "cursor-pointer rounded-md px-2 py-1 text-xs font-medium transition-all select-none",
                    activeTab === tab.type
                      ? "bg-primary font-semibold text-primary-foreground shadow-2xs"
                      : "bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </DialogHeader>

          {/* 搜索结果滚动列表 */}
          <div className="flex-1 overflow-y-auto p-2 sm:p-3 scrollbar-none [&::-webkit-scrollbar]:hidden">
            {!query.trim() ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-xs text-muted-foreground">
                <Search className="size-8 stroke-1 text-muted-foreground/40 mb-2" />
                <p className="font-medium text-sm text-foreground/80">
                  {lang === "zh" ? "输入关键词开始毫秒级全文检索" : "Type keywords to search"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {lang === "zh" ? "支持按拼音、中文词组、SKU、设备型号与技术标准模糊检索" : "Search by title, specs, SKU, tags or body content"}
                </p>
              </div>
            ) : results.length === 0 && !loading ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-xs text-muted-foreground">
                <p className="text-sm font-semibold text-foreground">
                  {lang === "zh" ? `未找到与 “${query}” 相关的结果` : `No results for "${query}"`}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {lang === "zh" ? "请尝试更换关键词，或切换上方分类过滤器" : "Try different keywords or switch category filter"}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {results.map((item, idx) => {
                  const isSelected = idx === selectedIndex
                  const badge = resolveBadgeInfo(item.type)

                  return (
                    <a
                      key={idx}
                      href={item.url}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "group flex flex-col gap-1 rounded-xl p-3 text-left transition-all",
                        isSelected
                          ? "bg-muted text-foreground shadow-2xs ring-1 ring-border/80"
                          : "hover:bg-muted/50 text-foreground"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {resolveIcon(item.type)}
                        <Badge
                          variant="outline"
                          className={cn("px-1.5 py-0 text-[10px] font-semibold border shrink-0", badge.class)}
                        >
                          {badge.label}
                        </Badge>
                        <h4 className="font-heading text-sm font-bold text-foreground truncate group-hover:text-primary">
                          {item.title}
                        </h4>
                        <ArrowRight className="ml-auto size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>

                      {item.excerpt && (
                        <p
                          className="line-clamp-2 text-xs leading-relaxed text-muted-foreground/90 pl-1"
                          dangerouslySetInnerHTML={{ __html: item.excerpt }}
                        />
                      )}
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          {/* 底部快捷按键提示栏 */}
          <div className="flex items-center justify-between border-t border-border/70 bg-muted/20 px-4 py-2 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-background px-1 font-mono text-[9px]">↑</kbd>
                <kbd className="rounded border border-border bg-background px-1 font-mono text-[9px]">↓</kbd>
                <span>{lang === "zh" ? "切换" : "Navigate"}</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-background px-1 font-mono text-[9px]">↵</kbd>
                <span>{lang === "zh" ? "进入" : "Select"}</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-background px-1 font-mono text-[9px]">Esc</kbd>
                <span>{lang === "zh" ? "关闭" : "Close"}</span>
              </span>
            </div>
            <span className="text-[10px] opacity-70">Powered by Pagefind</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
