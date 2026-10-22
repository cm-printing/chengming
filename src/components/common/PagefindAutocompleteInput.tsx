"use client"

import * as React from "react"
import { Search, X, Loader2, ArrowRight } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"

export interface AutocompleteResultItem {
  url: string
  title: string
  excerpt: string
  type?: string
}

export interface PagefindAutocompleteInputProps {
  lang: Lang
  filterType?: "product" | "help" | "insight" | "machine"
  value: string
  onChange: (value: string) => void
  onSelectResult?: (item: AutocompleteResultItem) => void
  placeholder?: string
  className?: string
  inputClassName?: string
  autoFocus?: boolean
  id?: string
  name?: string
  "aria-label"?: string
}

export function PagefindAutocompleteInput({
  lang,
  filterType,
  value,
  onChange,
  onSelectResult,
  placeholder,
  className,
  inputClassName,
  autoFocus = false,
  id,
  name,
  "aria-label": ariaLabel,
}: PagefindAutocompleteInputProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [results, setResults] = React.useState<AutocompleteResultItem[]>([])
  const [loading, setLoading] = React.useState(false)
  const [selectedIndex, setSelectedIndex] = React.useState(-1)
  const [pagefindInstance, setPagefindInstance] = React.useState<any>(null)

  const containerRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const dropdownId = React.useId()

  // 点击外部关闭下拉菜单
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // 动态导入 Pagefind 实例 (避免 Vite 预解析报错)
  const getPagefind = React.useCallback(async () => {
    if (pagefindInstance) return pagefindInstance
    // @ts-ignore
    if (typeof window !== "undefined" && window.__pagefind__) {
      // @ts-ignore
      setPagefindInstance(window.__pagefind__)
      // @ts-ignore
      return window.__pagefind__
    }

    try {
      const dynamicImport = new Function("url", "return import(url)")
      const pf = await dynamicImport("/pagefind/pagefind.js")
      if (pf?.init) {
        await pf.init()
      }
      // @ts-ignore
      if (typeof window !== "undefined") window.__pagefind__ = pf
      setPagefindInstance(pf)
      return pf
    } catch (err) {
      console.warn("[PagefindAutocompleteInput] Pagefind not ready:", err)
      return null
    }
  }, [pagefindInstance])

  // 防抖检索
  React.useEffect(() => {
    if (!value.trim()) {
      setResults([])
      setIsOpen(false)
      setLoading(false)
      return
    }

    let isMounted = true
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const pf = await getPagefind()
        if (!pf) {
          if (isMounted) setLoading(false)
          return
        }

        const filterOptions: Record<string, string> = {}
        if (filterType) {
          filterOptions.type = filterType
        }

        const searchRes = await pf.search(value.trim(), {
          filters:
            Object.keys(filterOptions).length > 0 ? filterOptions : undefined,
        })

        if (!isMounted) return

        const loadedResults = await Promise.all(
          searchRes.results.slice(0, 6).map(async (r: any) => {
            const data = await r.data()
            return {
              url: data.url,
              title: data.meta?.title || data.url,
              excerpt: data.excerpt || "",
              type: data.filters?.type?.[0] || filterType,
            }
          })
        )

        if (isMounted) {
          setResults(loadedResults)
          setSelectedIndex(-1)
          setIsOpen(true)
          setLoading(false)
        }
      } catch (err) {
        console.error("[PagefindAutocompleteInput] search error:", err)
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
  }, [value, filterType, getPagefind])

  // 处理项选择
  const handleSelect = (item: AutocompleteResultItem) => {
    setIsOpen(false)
    if (onSelectResult) {
      onSelectResult(item)
    } else {
      window.location.href = item.url
    }
  }

  // 键盘操作 (上下切换、Enter确认、Esc关闭)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      if (!isOpen && results.length > 0) {
        setIsOpen(true)
        setSelectedIndex(0)
      } else if (results.length > 0) {
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0))
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      if (isOpen && results.length > 0) {
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1))
      }
    } else if (e.key === "Enter") {
      if (isOpen && selectedIndex >= 0 && results[selectedIndex]) {
        e.preventDefault()
        handleSelect(results[selectedIndex])
      } else {
        // 如果没有高亮某一项，按回车直接关闭下拉框，保持在当前页面进行筛选
        setIsOpen(false)
      }
    } else if (e.key === "Escape") {
      e.preventDefault()
      setIsOpen(false)
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <InputGroup className={cn("bg-background", className)}>
        <InputGroupAddon align="inline-start">
          <Search className="size-4 text-muted-foreground" />
        </InputGroupAddon>
        <InputGroupInput
          ref={inputRef}
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => {
            if (results.length > 0 && value.trim()) setIsOpen(true)
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={ariaLabel || placeholder}
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-controls={dropdownId}
          autoFocus={autoFocus}
          className={inputClassName}
        />
        {loading && (
          <InputGroupAddon align="inline-end">
            <Loader2 className="size-3.5 animate-spin text-muted-foreground" />
          </InputGroupAddon>
        )}
        {value && !loading && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              onClick={() => {
                onChange("")
                setResults([])
                setIsOpen(false)
                inputRef.current?.focus()
              }}
              aria-label={lang === "zh" ? "清空搜索" : "Clear search"}
            >
              <X className="size-3" />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>

      {/* 浮动下拉搜索结果面板 */}
      {isOpen && (
        <div
          id={dropdownId}
          role="listbox"
          className="absolute top-full right-0 left-0 z-50 mt-1.5 flex max-h-80 animate-in flex-col gap-1 overflow-y-auto rounded-xl border border-border/80 bg-popover/95 p-1.5 text-popover-foreground shadow-xl backdrop-blur-md fade-in-0 zoom-in-95"
        >
          {results.length > 0 ? (
            <>
              <div className="mb-0.5 flex items-center justify-between border-b border-border/50 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                <span>
                  {lang === "zh"
                    ? `匹配到 ${results.length} 条检索建议`
                    : `${results.length} results`}
                </span>
                <span className="text-[10px] opacity-70">
                  {lang === "zh"
                    ? "按 ↑↓ 选择，Enter 查看"
                    : "↑↓ to navigate, Enter to view"}
                </span>
              </div>
              {results.map((item, idx) => {
                const isSelected = idx === selectedIndex
                return (
                  <a
                    key={idx}
                    href={item.url}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={(e) => {
                      e.preventDefault()
                      handleSelect(item)
                    }}
                    className={cn(
                      "group flex cursor-pointer flex-col gap-0.5 rounded-lg p-2 text-left transition-colors",
                      isSelected
                        ? "border-l-2 border-primary bg-primary/10 pl-2.5 font-medium text-primary"
                        : "text-foreground hover:bg-muted/70"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-heading text-xs font-semibold group-hover:text-primary">
                        {item.title}
                      </span>
                      <ArrowRight className="size-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    {item.excerpt && (
                      <p
                        className="line-clamp-1 text-[11px] text-muted-foreground/90 [&>mark]:rounded-xs [&>mark]:bg-primary/20 [&>mark]:font-medium [&>mark]:text-primary"
                        dangerouslySetInnerHTML={{ __html: item.excerpt }}
                      />
                    )}
                  </a>
                )
              })}
            </>
          ) : (
            !loading &&
            value.trim() && (
              <div className="p-3 text-center text-xs text-muted-foreground">
                {lang === "zh"
                  ? "未匹配到特定项目，按 Enter 键在当前列表内搜索"
                  : "No suggestions found. Press Enter to filter list."}
              </div>
            )
          )}
        </div>
      )}
    </div>
  )
}
