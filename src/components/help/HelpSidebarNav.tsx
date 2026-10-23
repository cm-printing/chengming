"use client"

import * as React from "react"
import {
  FileCheck,
  Layers,
  Clock,
  Truck,
  HelpCircle,
  BookOpen,
  BookMarked,
  FolderOpen,
} from "lucide-react"
import type { Lang } from "@/lib/meta"
import { formatLocalizedUrl } from "@/lib/nav"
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

  // 若用户在侧边栏搜索框输入检索词，联动本地分类树展开与过滤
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
            articles:
              matchingArticles.length > 0 ? matchingArticles : cat.articles,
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
        className={cn("w-72 select-none xl:w-80", className)}
      >
        {/* 顶部头部：门户标题与搜索框 (桌面端常驻，小屏在外部吸顶条呈现) */}
        <SidebarHeader className="flex flex-col gap-2.5 border-b border-border/70 p-3">
          <div className="flex w-full items-center justify-between gap-2">
            <a
              href={formatLocalizedUrl(lang, "/help")}
              className="flex items-center gap-2.5 truncate transition-colors hover:opacity-85"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all">
                <BookMarked className="size-4" />
              </div>
              <div className="flex flex-col truncate">
                <span className="truncate font-heading font-bold text-foreground">
                  {lang === "zh" ? "诚铭帮助中心" : "Help Center"}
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
              placeholder={
                lang === "zh" ? "在帮助中心搜索..." : "Search help docs..."
              }
            />
          </div>
        </SidebarHeader>

        {/* 侧边栏主体：分类树与文章列表 (全展开模式) */}
        <SidebarContent className="gap-1.5 overflow-y-auto p-2.5">
          {/* 首页总览快速链接 */}
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={!currentSlug && !currentCategorySlug}
                render={<a href={formatLocalizedUrl(lang, "/help")} />}
                tooltip={
                  lang === "zh" ? "帮助中心总览" : "Help Portal Overview"
                }
                className={cn(
                  "flex h-9 items-center gap-2.5 rounded-l-none rounded-r-lg border-l-2 px-2.5 text-sm font-semibold transition-colors duration-150",
                  !currentSlug && !currentCategorySlug
                    ? "border-l-primary bg-primary/10 font-semibold text-primary"
                    : "border-l-transparent text-foreground hover:bg-muted/70"
                )}
              >
                <FolderOpen className="size-4 shrink-0 text-primary" />
                <span className="link-underline-slide truncate">
                  {lang === "zh" ? "帮助中心首页" : "Help Portal"}
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>

          <SidebarSeparator className="my-1.5" />

          {/* 各分类分组 (全展开模式，无需折叠箭头) */}
          {displayedCategories.map((category) => {
            const isCatActive = currentCategorySlug === category.slug

            return (
              <SidebarGroup key={category.slug} className="p-0">
                <SidebarGroupLabel className="sr-only">
                  {category.title}
                </SidebarGroupLabel>

                <SidebarMenu>
                  <SidebarMenuItem>
                    {/* 分类标题行：点击跳转分类落地页，支持独立下划线动画 */}
                    <div className="flex items-center">
                      <SidebarMenuButton
                        isActive={isCatActive}
                        render={
                          <a
                            href={formatLocalizedUrl(
                              lang,
                              `/help/category/${category.slug}`
                            )}
                          />
                        }
                        tooltip={category.title}
                        className={cn(
                          "flex h-9 w-full items-center justify-start gap-2.5 rounded-l-none rounded-r-lg border-l-2 px-2.5 text-sm font-semibold tracking-tight transition-colors duration-150",
                          isCatActive
                            ? "border-l-primary bg-primary/10 font-semibold text-primary"
                            : "border-l-transparent text-foreground hover:bg-muted/70"
                        )}
                      >
                        {resolveCategoryIcon(category.icon)}
                        <span className="link-underline-slide truncate">
                          {category.title}
                        </span>
                      </SidebarMenuButton>
                    </div>

                    {/* 所属文章列表：全展开，支持独立下划线动画 */}
                    <SidebarMenuSub className="mt-1 ml-3 space-y-0.5 border-l border-border/70 pl-2">
                      {category.articles.map((article) => {
                        const isArticleActive = currentSlug === article.slug

                        return (
                          <SidebarMenuSubItem key={article.slug}>
                            <SidebarMenuSubButton
                              isActive={isArticleActive}
                              render={
                                <a
                                  href={formatLocalizedUrl(
                                    lang,
                                    `/help/${article.slug}`
                                  )}
                                />
                              }
                              className={cn(
                                "flex min-h-[34px] items-center justify-between gap-1.5 rounded-l-none rounded-r-md border-l-2 px-2.5 py-1.5 text-sm transition-colors duration-150",
                                isArticleActive
                                  ? "border-l-primary bg-primary/10 font-medium text-primary shadow-2xs"
                                  : "border-l-transparent text-muted-foreground hover:border-l-border/60 hover:bg-muted/70 hover:text-foreground"
                              )}
                            >
                              <span className="link-underline-slide line-clamp-1 flex-1 truncate text-left">
                                {article.title}
                              </span>
                              {article.is_faq && (
                                <Badge
                                  variant="outline"
                                  className={cn(
                                    "shrink-0 px-1.5 py-0 font-mono text-[10px]",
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
