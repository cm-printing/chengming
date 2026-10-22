"use client"

import * as React from "react"
import {
  FileCheck,
  Layers,
  Clock,
  Truck,
  HelpCircle,
  BookOpen,
  ChevronDown,
  BookMarked,
  FolderOpen,
} from "lucide-react"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { PagefindAutocompleteInput } from "@/components/common/PagefindAutocompleteInput"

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

export interface HelpSidebarNavProps {
  lang: Lang
  categories: HelpCategoryItem[]
  currentSlug?: string
  currentCategorySlug?: string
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

export function HelpSidebarNav({
  lang,
  categories,
  currentSlug = "",
  currentCategorySlug = "",
  className,
}: HelpSidebarNavProps) {
  const [searchQuery, setSearchQuery] = React.useState("")

  // 记录每个分类的折叠与展开状态 (默认当前文章所属分类或全展开)
  const [openCategories, setOpenCategories] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    categories.forEach((cat) => {
      // 如果当前文章或分类处于此分组内，或者总数较少，默认全部展开方便查阅
      const hasCurrentArticle = cat.articles.some((a) => a.slug === currentSlug)
      const isCurrentCat = cat.slug === currentCategorySlug
      initial[cat.slug] = hasCurrentArticle || isCurrentCat || true
    })
    return initial
  })

  const toggleCategory = (slug: string) => {
    setOpenCategories((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }))
  }

  // 若用户在侧边栏搜索框输入检索词，亦联动本地分类树展开与过滤
  const displayedCategories = React.useMemo(() => {
    if (!searchQuery.trim()) return categories
    const q = searchQuery.toLowerCase().trim()
    return categories
      .map((cat) => {
        const matchesCat = cat.title.toLowerCase().includes(q)
        const matchingArticles = cat.articles.filter((a) =>
          a.title.toLowerCase().includes(q)
        )
        if (matchesCat || matchingArticles.length > 0) {
          return {
            ...cat,
            articles: matchingArticles.length > 0 ? matchingArticles : cat.articles,
          }
        }
        return null
      })
      .filter(Boolean) as HelpCategoryItem[]
  }, [categories, searchQuery])

  return (
    <TooltipProvider>
      <Sidebar
        variant="sticky"
        className={cn("w-72 xl:w-80 select-none", className)}
      >
        {/* 顶部头部：门户标题与搜索框 (桌面端常驻，小屏在外部吸顶条呈现) */}
        <SidebarHeader className="p-3 border-b border-border/70 flex flex-col gap-2.5">
          <div className="flex w-full items-center justify-between gap-2">
            <a
              href={`/${lang}/help`}
              className="flex items-center gap-2.5 group truncate transition-colors"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <BookMarked className="size-4" />
              </div>
              <div className="flex flex-col truncate">
                <span className="font-heading text-sm font-bold text-foreground truncate">
                  {lang === "zh" ? "诚铭帮助中心" : "Help Center"}
                </span>
                <span className="text-[11px] text-muted-foreground truncate">
                  {lang === "zh" ? "知识库与印前规范" : "Docs & Guidelines"}
                </span>
              </div>
            </a>
          </div>

          {/* 搜索输入框 (样式与 Product Index 保持完全一致，通过 Pagefind 模糊检索并弹出建议下拉框) */}
          <div className="w-full">
            <PagefindAutocompleteInput
              lang={lang}
              filterType="help"
              value={searchQuery}
              onChange={(val) => setSearchQuery(val)}
              placeholder={lang === "zh" ? "在帮助中心搜索..." : "Search help docs..."}
            />
          </div>
        </SidebarHeader>

        {/* 侧边栏主体：分类树与文章列表 */}
        <SidebarContent className="p-2.5 gap-1.5 overflow-y-auto">
          {/* 首页总览快速链接 */}
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={!currentSlug && !currentCategorySlug}
                render={<a href={`/${lang}/help`} />}
                tooltip={lang === "zh" ? "帮助中心总览" : "Help Portal Overview"}
                className={cn(
                  "font-medium text-sm rounded-r-lg rounded-l-none border-l-2 h-9 px-2.5 transition-colors duration-150",
                  !currentSlug && !currentCategorySlug
                    ? "border-l-primary bg-primary/10 text-primary font-semibold"
                    : "border-l-transparent text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                )}
              >
                <FolderOpen className="size-4 shrink-0 text-primary" />
                <span className="truncate">{lang === "zh" ? "帮助中心首页" : "Help Portal"}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>

          <SidebarSeparator className="my-1.5" />

          {/* 各分类分组 */}
          {displayedCategories.map((category) => {
            const isCatActive = currentCategorySlug === category.slug
            const isOpen = !!openCategories[category.slug]

            return (
              <SidebarGroup key={category.slug} className="p-0">
                <SidebarGroupLabel className="sr-only">
                  {category.title}
                </SidebarGroupLabel>

                <SidebarMenu>
                  <SidebarMenuItem>
                    {/* 分类标题行：点击可跳转分类落地页，右侧箭头控制折叠 */}
                    <div className="flex items-center gap-1 group/header">
                      <SidebarMenuButton
                        isActive={isCatActive}
                        render={<a href={`/${lang}/help/category/${category.slug}`} />}
                        tooltip={category.title}
                        className={cn(
                          "flex-1 justify-start gap-2.5 rounded-r-lg rounded-l-none border-l-2 text-sm font-semibold tracking-tight h-9 px-2.5 transition-colors duration-150",
                          isCatActive
                            ? "border-l-primary bg-primary/10 text-primary font-semibold"
                            : "border-l-transparent text-foreground hover:bg-muted/70"
                        )}
                      >
                        {resolveCategoryIcon(category.icon)}
                        <span className="truncate">{category.title}</span>
                      </SidebarMenuButton>

                      {/* 折叠切换手风琴小按钮 */}
                      <button
                        type="button"
                        onClick={() => toggleCategory(category.slug)}
                        aria-label="Toggle category articles"
                        className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
                      >
                        <ChevronDown
                          className={cn(
                            "size-3.5 transition-transform duration-200",
                            isOpen ? "rotate-0" : "-rotate-90 text-muted-foreground/60"
                          )}
                        />
                      </button>
                    </div>

                    {/* 所属文章列表 */}
                    {isOpen && (
                      <SidebarMenuSub className="mt-1 ml-3 border-l border-border/70 pl-2 space-y-0.5">
                        {category.articles.map((article) => {
                          const isArticleActive = currentSlug === article.slug

                          return (
                            <SidebarMenuSubItem key={article.slug}>
                              <SidebarMenuSubButton
                                isActive={isArticleActive}
                                render={<a href={`/${lang}/help/${article.slug}`} />}
                                className={cn(
                                  "group/sub flex items-center justify-between gap-1.5 rounded-r-md rounded-l-none border-l-2 px-2.5 py-1.5 text-sm min-h-[34px] transition-colors duration-150",
                                  isArticleActive
                                    ? "border-l-primary bg-primary/10 text-primary font-medium shadow-2xs"
                                    : "border-l-transparent text-muted-foreground hover:border-l-border/60 hover:bg-muted/70 hover:text-foreground"
                                )}
                              >
                                <span className="line-clamp-1 truncate flex-1 text-left">
                                  {article.title}
                                </span>
                                {article.is_faq && (
                                  <Badge
                                    variant="outline"
                                    className={cn(
                                      "px-1.5 py-0 text-[10px] font-mono shrink-0",
                                      isArticleActive
                                        ? "border-primary/40 bg-primary/20 text-primary"
                                        : "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                    )}
                                  >
                                    FAQ
                                  </Badge>
                                )}
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          )
                        })}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            )
          })}
        </SidebarContent>
      </Sidebar>
    </TooltipProvider>
  )
}
