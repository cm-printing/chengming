"use client"

import * as React from "react"
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { BookOpen } from "lucide-react"
import { HelpSidebarNav, type HelpCategoryItem } from "./HelpSidebarNav"
import { PagefindAutocompleteInput } from "@/components/common/PagefindAutocompleteInput"
import type { Lang } from "@/lib/meta"

export interface HelpLayoutContainerProps {
  lang: Lang
  categories: HelpCategoryItem[]
  currentSlug?: string
  currentCategorySlug?: string
  children: React.ReactNode
}

/**
 * 移动端与平板端 (< md) 粘性快捷工具条
 * 参考 Product 吸顶筛选栏规范：
 * - 左侧：打开帮助中心目录 Sheet 的醒目按钮 (icon + 帮助中心)
 * - 右侧：长条形 Help 页面模糊检索与下拉建议输入框
 * - 滚动时吸附在 top-16 Header 之下
 */
function HelpMobileStickyToolbar({ lang }: { lang: Lang }) {
  const { toggleSidebar } = useSidebar()
  const [searchQuery, setSearchQuery] = React.useState("")

  return (
    <div className="sticky top-16 z-30 flex w-full items-center justify-between gap-2.5 border-b border-border/80 bg-background/95 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 md:hidden">
      {/* 1. 左侧：展开帮助中心 Sheet 的醒目按钮 */}
      <Button
        type="button"
        variant="outline"
        onClick={toggleSidebar}
        aria-label={
          lang === "zh" ? "打开帮助中心目录" : "Open Help Center Navigation"
        }
      >
        <BookOpen className="size-4 shrink-0 text-primary" />
        <span>{lang === "zh" ? "帮助中心" : "Help Center"}</span>
      </Button>

      {/* 2. 右侧：Help 页面专用模糊搜索 (Pagefind 自动完成下拉框) */}
      <div className="min-w-0 flex-1">
        <PagefindAutocompleteInput
          lang={lang}
          filterType="help"
          value={searchQuery}
          onChange={(val) => setSearchQuery(val)}
          placeholder={
            lang === "zh" ? "搜索帮助文档..." : "Search help docs..."
          }
          className="w-full"
        />
      </div>
    </div>
  )
}

export function HelpLayoutContainer({
  lang,
  categories,
  currentSlug = "",
  currentCategorySlug = "",
  children,
}: HelpLayoutContainerProps) {
  return (
    <SidebarProvider
      defaultOpen={true}
      className="min-h-0 w-full flex-col items-start gap-6 md:flex-row lg:gap-8"
    >
      {/* 移动端与平板端 (< md) 吸顶快捷栏 */}
      <HelpMobileStickyToolbar lang={lang} />

      {/* 桌面端常开侧边栏 / 移动端 Sheet 抽屉 */}
      <HelpSidebarNav
        lang={lang}
        categories={categories}
        currentSlug={currentSlug}
        currentCategorySlug={currentCategorySlug}
      />

      {/* 右侧主内容展示区 */}
      <main className="flex w-full min-w-0 flex-1 flex-col">{children}</main>
    </SidebarProvider>
  )
}
