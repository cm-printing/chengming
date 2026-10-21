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
  SidebarFooter,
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
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { GlobalSearchDialog } from "@/components/common/GlobalSearchDialog"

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

  return (
    <TooltipProvider>
      <Sidebar
        variant="sticky"
        collapsible="icon"
        className={cn("w-64 xl:w-72 select-none", className)}
      >
        {/* 顶部头部：门户标题、折叠触发器与搜索 */}
        <SidebarHeader className="p-2.5 border-b border-border/70 flex flex-col items-center">
          <div className="flex w-full items-center justify-between gap-2 group-data-[collapsible=icon]:justify-center">
            <a
              href={`/${lang}/help`}
              className="flex items-center gap-2 group truncate transition-colors group-data-[collapsible=icon]:hidden"
            >
              <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <BookMarked className="size-4" />
              </div>
              <div className="flex flex-col truncate">
                <span className="font-heading text-xs font-bold text-foreground truncate">
                  {lang === "zh" ? "诚铭帮助中心" : "Help Center"}
                </span>
                <span className="text-[10px] text-muted-foreground truncate">
                  {lang === "zh" ? "知识库与印前规范" : "Docs & Guidelines"}
                </span>
              </div>
            </a>

            <SidebarTrigger className="text-muted-foreground hover:text-foreground hover:bg-muted size-7 shrink-0" />
          </div>

          {/* 搜索触发按钮 (全宽搜索框或折叠时的搜索小图标) */}
          <div className="pt-2 w-full flex justify-center">
            <div className="w-full group-data-[collapsible=icon]:hidden">
              <GlobalSearchDialog
                lang={lang}
                defaultFilterType="help"
                triggerVariant="header-input"
                className="w-full"
                placeholder={lang === "zh" ? "在帮助中心搜索..." : "Search help docs..."}
              />
            </div>
            <div className="hidden group-data-[collapsible=icon]:block">
              <GlobalSearchDialog
                lang={lang}
                defaultFilterType="help"
                triggerVariant="icon"
                className="size-7"
              />
            </div>
          </div>
        </SidebarHeader>

        {/* 侧边栏主体：分类树与文章列表 */}
        <SidebarContent className="p-2 gap-1 overflow-y-auto">
          {/* 首页总览快速链接 */}
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={!currentSlug && !currentCategorySlug}
                render={<a href={`/${lang}/help`} />}
                tooltip={lang === "zh" ? "帮助中心总览" : "Help Portal Overview"}
                className={cn(
                  "font-medium text-xs rounded-lg transition-all",
                  !currentSlug && !currentCategorySlug
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-foreground hover:bg-muted"
                )}
              >
                <FolderOpen className="size-4 shrink-0" />
                <span className="truncate">{lang === "zh" ? "帮助中心首页" : "Help Portal"}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>

          <SidebarSeparator className="my-1.5" />

          {/* 各分类分组 */}
          {categories.map((category) => {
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
                          "flex-1 justify-start gap-2 rounded-lg text-xs font-semibold tracking-tight transition-all",
                          isCatActive
                            ? "bg-muted text-primary font-bold"
                            : "text-foreground hover:bg-muted/80"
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
                        className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-all group-data-[collapsible=icon]:hidden"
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
                      <SidebarMenuSub className="mt-1 ml-3 border-l border-border/70 pl-2">
                        {category.articles.map((article) => {
                          const isArticleActive = currentSlug === article.slug

                          return (
                            <SidebarMenuSubItem key={article.slug}>
                              <SidebarMenuSubButton
                                isActive={isArticleActive}
                                render={<a href={`/${lang}/help/${article.slug}`} />}
                                className={cn(
                                  "group/sub flex items-center justify-between gap-1.5 rounded-md px-2 py-1.5 text-xs transition-all",
                                  isArticleActive
                                    ? "bg-primary text-primary-foreground font-semibold shadow-2xs hover:bg-primary/95 hover:text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                              >
                                <span className="line-clamp-1 truncate flex-1 text-left">
                                  {article.title}
                                </span>
                                {article.is_faq && (
                                  <Badge
                                    variant="outline"
                                    className={cn(
                                      "px-1 py-0 text-[9px] font-mono shrink-0",
                                      isArticleActive
                                        ? "border-primary-foreground/40 bg-primary-foreground/20 text-primary-foreground"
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

        {/* 侧边栏底部：人工工程师咨询 CTA */}
        <SidebarFooter className="p-3 border-t border-border/70 group-data-[collapsible=icon]:hidden">
          <div className="flex flex-col gap-1.5 rounded-xl border border-border/80 bg-muted/30 p-2.5 text-left">
            <span className="text-xs font-bold text-foreground">
              {lang === "zh" ? "工艺方案定制" : "Need Custom Help?"}
            </span>
            <p className="text-[11px] leading-relaxed text-muted-foreground line-clamp-2">
              {lang === "zh"
                ? "支持 1 对 1 审稿与免费打样评估。"
                : "Free preflight proofing and material guidance."}
            </p>
            <a
              href={`/${lang}/contact`}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground shadow-2xs hover:bg-primary/90 transition-all"
            >
              {lang === "zh" ? "咨询工程师" : "Contact Engineers"}
            </a>
          </div>
        </SidebarFooter>
      </Sidebar>
    </TooltipProvider>
  )
}
