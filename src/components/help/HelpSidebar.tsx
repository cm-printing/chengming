"use client"

import * as React from "react"
import {
  Search,
  X,
  FileCheck,
  Layers,
  Clock,
  Truck,
  HelpCircle,
  BookOpen,
  ChevronRight,
  Menu,
} from "lucide-react"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export interface HelpCategoryItem {
  slug: string
  title: string
  icon?: string
  description?: string
  articles: Array<{
    slug: string
    title: string
    is_faq?: boolean
    tags?: string[]
  }>
}

export interface HelpSidebarProps {
  lang: Lang
  categories: HelpCategoryItem[]
  currentSlug: string
  className?: string
}

function resolveCategoryIcon(iconName?: string) {
  switch (iconName?.toLowerCase()) {
    case "filecheck":
      return <FileCheck className="size-4 shrink-0 text-primary" />
    case "layers":
      return <Layers className="size-4 shrink-0 text-primary" />
    case "clock":
      return <Clock className="size-4 shrink-0 text-primary" />
    case "truck":
      return <Truck className="size-4 shrink-0 text-primary" />
    case "bookopen":
      return <BookOpen className="size-4 shrink-0 text-primary" />
    default:
      return <HelpCircle className="size-4 shrink-0 text-primary" />
  }
}

export function HelpSidebar({
  lang,
  categories,
  currentSlug,
  className,
}: HelpSidebarProps) {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [mobileOpen, setMobileOpen] = React.useState(false)

  // 关键词本地即时检索过滤
  const filteredCategories = React.useMemo(() => {
    if (!searchQuery.trim()) return categories
    const q = searchQuery.toLowerCase().trim()

    return categories
      .map((cat) => {
        const matchedArticles = cat.articles.filter((art) => {
          const matchTitle = art.title.toLowerCase().includes(q)
          const matchTag = art.tags?.some((t) => t.toLowerCase().includes(q))
          return matchTitle || matchTag
        })

        if (matchedArticles.length === 0 && !cat.title.toLowerCase().includes(q)) {
          return null
        }

        return {
          ...cat,
          articles: matchedArticles.length > 0 ? matchedArticles : cat.articles,
        }
      })
      .filter((c): c is HelpCategoryItem => c !== null)
  }, [categories, searchQuery])

  // 侧边栏纯内容容器（供桌面侧边栏与移动端 Sheet 共享）
  const SidebarContent = (
    <div className="flex flex-col gap-5 text-sm">
      {/* 1. 顶部即时搜索框 */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Search className="size-3 text-primary" />
          <span>{lang === "zh" ? "检索帮助文档" : "Search Help Guides"}</span>
        </label>
        <InputGroup className="bg-background">
          <InputGroupAddon align="inline-start">
            <Search className="size-4 text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === "zh"
                ? "搜索问题、出血、工艺..."
                : "Search topics, bleed, specs..."
            }
            aria-label={lang === "zh" ? "搜索帮助文档" : "Search help docs"}
          />
          {searchQuery && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                onClick={() => setSearchQuery("")}
                aria-label={lang === "zh" ? "清空搜索" : "Clear search"}
              >
                <X className="size-3" />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>

      {/* 2. 知识库分类与文章目录树 */}
      <div className="flex flex-col gap-6">
        {filteredCategories.length === 0 ? (
          <div className="p-6 text-center text-xs text-muted-foreground bg-muted/20 rounded-xl border border-dashed border-border/80">
            {lang === "zh" ? "未找到匹配的文档指引" : "No guides found"}
          </div>
        ) : (
          filteredCategories.map((cat) => (
            <div key={cat.slug} className="flex flex-col gap-2">
              {/* 分类标题与专属矢量图标 */}
              <div className="flex items-center gap-2 border-b border-border/50 pb-2 px-1">
                {resolveCategoryIcon(cat.icon)}
                <span className="font-heading text-sm font-bold tracking-tight text-foreground truncate">
                  {cat.title}
                </span>
                <span className="ml-auto text-[11px] font-medium text-muted-foreground/80">
                  {cat.articles.length}
                </span>
              </div>

              {/* 该分类下的文章列表 */}
              <ul className="flex flex-col gap-1 pl-1">
                {cat.articles.map((art) => {
                  const isActive = art.slug === currentSlug
                  return (
                    <li key={art.slug}>
                      <a
                        href={`/${lang}/help/${art.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "group flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs sm:text-sm transition-all leading-snug",
                          isActive
                            ? "bg-primary font-semibold text-primary-foreground shadow-2xs"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <ChevronRight
                          className={cn(
                            "size-3.5 mt-0.5 shrink-0 transition-transform",
                            isActive
                              ? "text-primary-foreground translate-x-0.5"
                              : "text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-0.5"
                          )}
                        />
                        <span className="line-clamp-2 flex-1 text-left">
                          {art.title}
                        </span>
                        {art.is_faq && (
                          <Badge
                            variant={isActive ? "secondary" : "outline"}
                            className={cn(
                              "shrink-0 text-[10px] px-1 py-0 h-4 border-none",
                              isActive
                                ? "bg-primary-foreground/20 text-primary-foreground"
                                : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            )}
                          >
                            FAQ
                          </Badge>
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* 移动端/平板端 (< lg) 粘性抽屉触发条 */}
      <div className="sticky top-16 z-30 mb-6 flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/95 p-3 shadow-xs backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2">
          <BookOpen className="size-4 text-primary" />
          <span className="text-sm font-bold text-foreground">
            {lang === "zh" ? "文档导航目录" : "Docs Navigation"}
          </span>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 h-8 text-xs font-semibold"
              />
            }
          >
            <Menu className="size-3.5" />
            <span>{lang === "zh" ? "浏览目录" : "Browse Menu"}</span>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="flex w-[310px] sm:w-[360px] flex-col p-0"
          >
            <SheetHeader className="border-b border-border p-4 text-left">
              <SheetTitle className="flex items-center gap-2 text-base font-bold text-foreground">
                <BookOpen className="size-4 text-primary" />
                <span>{lang === "zh" ? "帮助文档目录" : "Help Documentation"}</span>
              </SheetTitle>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto p-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
              {SidebarContent}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* 桌面端 (>= lg) 固定粘性侧边栏 */}
      <aside
        className={cn(
          "sticky top-20 hidden max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-border/80 bg-card p-4 shadow-2xs lg:flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          className
        )}
      >
        {SidebarContent}
      </aside>
    </>
  )
}
