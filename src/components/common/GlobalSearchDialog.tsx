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
  triggerVariant?: "header-input" | "mobile-header-input" | "header-button" | "inline-button" | "icon" | "custom"
  className?: string
  placeholder?: string
  children?: React.ReactNode
}

export function GlobalSearchDialog({
  lang,
  defaultFilterType = "all",
  triggerVariant = "header-input",
  className,
  placeholder,
  children,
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
          // @ts-ignore
          if (typeof window !== "undefined" && window.__pagefind__) {
            // @ts-ignore
            pf = window.__pagefind__
          } else {
            const dynamicImport = new Function("url", "return import(url)")
            pf = await dynamicImport("/pagefind/pagefind.js")
            if (pf?.init) {
              await pf.init()
            }
            // @ts-ignore
            if (typeof window !== "undefined") window.__pagefind__ = pf
          }
          setPagefindInstance(pf)
        }

        if (!pf) {
          if (isMounted) setLoading(false)
          return
        }

        const filterOptions: Record<string, string> = {}
        if (activeTab !== "all") {
          filterOptions.type = activeTab
        }

        const searchRes = await pf.search(query.trim(), {
          filters: Object.keys(filterOptions).length > 0 ? filterOptions : undefined,
        })

        if (!isMounted) return

        const loadedResults = await Promise.all(
          searchRes.results.slice(0, 12).map(async (r: any) => {
            const data = await r.data()
            return {
              url: data.url,
              title: data.meta?.title || data.url,
              excerpt: data.excerpt || "",
              type: data.filters?.type?.[0] || "doc",
            }
          })
        )

        if (isMounted) {
          setResults(loadedResults)
          setSelectedIndex(0)
          setLoading(false)
        }
      } catch (err) {
        console.error("Global search error:", err)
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

  // 键盘导航
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return

    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1))
    } else if (e.key === "Enter") {
      e.preventDefault()
      const target = results[selectedIndex]
      if (target) {
        setOpen(false)
        window.location.href = target.url
      }
    }
  }

  const tabOptions: Array<{ type: SearchFilterType; label: string }> = [
    { type: "all", label: lang === "zh" ? "全部内容" : "All" },
    { type: "product", label: lang === "zh" ? "产品案例" : "Products" },
    { type: "machine", label: lang === "zh" ? "生产设备" : "Machinery" },
    { type: "insight", label: lang === "zh" ? "技术专栏" : "Insights" },
    { type: "help", label: lang === "zh" ? "帮助文档" : "Help Docs" },
  ]

  const resolveBadgeInfo = (type?: string) => {
    switch (type) {
      case "help":
        return { label: lang === "zh" ? "印艺规范" : "Help", class: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30" }
      case "insight":
        return { label: lang === "zh" ? "专栏洞察" : "Insight", class: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30" }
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
        return <FileText className="size-4 text-blue-500 shrink-0" />
      case "insight":
        return <BookOpen className="size-4 text-emerald-500 shrink-0" />
      case "product":
        return <Printer className="size-4 text-primary shrink-0" />
      case "machine":
        return <Cpu className="size-4 text-amber-500 shrink-0" />
      default:
        return <Sparkles className="size-4 text-muted-foreground shrink-0" />
    }
  }

  return (
    <>
      {/* 触发器视图呈现 */}
      {triggerVariant === "header-input" || triggerVariant === "mobile-header-input" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "group relative flex h-9 items-center justify-between rounded-lg border border-border/80 bg-muted/40 px-2.5 text-xs text-muted-foreground shadow-2xs transition-all hover:border-primary/50 hover:bg-muted active:scale-[0.98] cursor-pointer",
            triggerVariant === "header-input" ? "w-44 xl:w-56" : "w-full max-w-[220px] sm:max-w-xs",
            className
          )}
          aria-label={lang === "zh" ? "全局搜索 (Ctrl+K)" : "Global Search (Ctrl+K)"}
        >
          <div className="flex items-center gap-1.5 truncate">
            <Search className="size-3.5 text-muted-foreground/70 transition-colors group-hover:text-primary shrink-0" />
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
      ) : triggerVariant === "custom" && children ? (
        <div onClick={() => setOpen(true)} className={className}>
          {children}
        </div>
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

      {/* 搜索对话框弹窗 (放大至 max-w-3xl / lg:max-w-4xl，高度稳定在 80vh，位于视觉中心) */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="flex h-[80vh] max-h-[700px] w-[95vw] max-w-3xl lg:max-w-4xl flex-col gap-0 overflow-hidden p-0 shadow-2xl rounded-2xl border border-border/80"
          onKeyDown={handleKeyDown}
        >
          <DialogHeader className="border-b border-border/70 p-4 sm:p-5 pb-3">
            <DialogTitle className="sr-only">
              {lang === "zh" ? "全局搜索" : "Global Search"}
            </DialogTitle>

            {/* 顶栏搜索输入框 (放大字体与图标) */}
            <div className="flex items-center gap-3">
              <Search className="size-5 shrink-0 text-primary" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "zh"
                    ? "搜索全站产品工艺、机台、专栏或帮助文档..."
                    : "Search products, machinery, articles, or help docs..."
                }
                className="h-11 sm:h-12 w-full bg-transparent text-base sm:text-lg font-medium text-foreground outline-none placeholder:text-muted-foreground"
              />
              {loading && <Loader2 className="size-5 animate-spin text-primary shrink-0" />}
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              )}
            </div>

            {/* 分类过滤药丸 Tabs */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/40 mt-3">
              {tabOptions.map((tab) => (
                <button
                  key={tab.type}
                  type="button"
                  onClick={() => setActiveTab(tab.type)}
                  className={cn(
                    "cursor-pointer rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-all select-none",
                    activeTab === tab.type
                      ? "bg-primary font-semibold text-primary-foreground shadow-2xs"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </DialogHeader>

          {/* 搜索结果滚动列表 (更通透舒适的字号与排版) */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-5 scrollbar-none [&::-webkit-scrollbar]:hidden">
            {!query.trim() ? (
              <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-center text-xs text-muted-foreground">
                <Search className="size-10 stroke-1 text-muted-foreground/40 mb-3" />
                <p className="font-semibold text-base sm:text-lg text-foreground">
                  {lang === "zh" ? "输入关键词开始毫秒级全文检索" : "Type keywords to search"}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 max-w-md">
                  {lang === "zh" ? "支持按拼音、中文词组、SKU、设备型号与技术标准模糊检索" : "Search by title, specs, SKU, tags or body content"}
                </p>
              </div>
            ) : results.length === 0 && !loading ? (
              <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-center text-xs text-muted-foreground">
                <p className="text-base sm:text-lg font-semibold text-foreground">
                  {lang === "zh" ? `未找到与 “${query}” 相关的结果` : `No results for "${query}"`}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
                  {lang === "zh" ? "请尝试更换关键词，或切换上方分类过滤器" : "Try different keywords or switch category filter"}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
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
                        "group flex flex-col gap-1.5 rounded-xl p-3.5 sm:p-4 text-left transition-all",
                        isSelected
                          ? "bg-muted text-foreground shadow-2xs ring-1 ring-border/80"
                          : "hover:bg-muted/50 text-foreground"
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        {resolveIcon(item.type)}
                        <Badge
                          variant="outline"
                          className={cn("px-2 py-0.5 text-xs font-semibold border shrink-0", badge.class)}
                        >
                          {badge.label}
                        </Badge>
                        <h4 className="font-heading text-sm sm:text-base font-bold text-foreground truncate group-hover:text-primary">
                          {item.title}
                        </h4>
                        <ArrowRight className="ml-auto size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 shrink-0" />
                      </div>

                      {item.excerpt && (
                        <p
                          className="line-clamp-2 text-xs sm:text-sm leading-relaxed text-muted-foreground/90 pl-1"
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
          <div className="flex items-center justify-between border-t border-border/70 bg-muted/20 px-5 py-2.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">↑</kbd>
                <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">↓</kbd>
                <span>{lang === "zh" ? "切换" : "Navigate"}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">↵</kbd>
                <span>{lang === "zh" ? "进入" : "Select"}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">Esc</kbd>
                <span>{lang === "zh" ? "关闭" : "Close"}</span>
              </span>
            </div>
            <span className="text-[11px] opacity-70">Powered by Pagefind</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
