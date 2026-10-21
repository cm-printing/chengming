"use client"

import * as React from "react"
import {
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { HelpSidebarNav, type HelpCategoryItem } from "./HelpSidebarNav"
import { GlobalSearchDialog } from "@/components/common/GlobalSearchDialog"
import type { Lang } from "@/lib/meta"
import { BookOpen } from "lucide-react"

export interface HelpLayoutContainerProps {
  lang: Lang
  categories: HelpCategoryItem[]
  currentSlug?: string
  currentCategorySlug?: string
  children: React.ReactNode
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
      className="min-h-0 w-full items-start gap-6 lg:gap-8 flex-col md:flex-row"
    >
      {/* 移动端 (md以下) 顶部快捷操作栏：打开文档侧边栏抽屉与全站搜索 */}
      <div className="flex w-full items-center justify-between rounded-xl border border-border/80 bg-muted/30 p-2.5 md:hidden shadow-2xs">
        <SidebarTrigger className="flex items-center gap-1.5 text-xs font-medium text-foreground">
          <BookOpen className="size-4 text-primary" />
          <span>{lang === "zh" ? "文档导航目录" : "Help Navigation"}</span>
        </SidebarTrigger>

        <GlobalSearchDialog
          lang={lang}
          defaultFilterType="help"
          triggerVariant="header-button"
        />
      </div>

      {/* 桌面端 & 平板端 Shadcn 可折叠侧边栏 */}
      <HelpSidebarNav
        lang={lang}
        categories={categories}
        currentSlug={currentSlug}
        currentCategorySlug={currentCategorySlug}
      />

      {/* 右侧主内容展示区 */}
      <main className="flex-1 min-w-0 w-full flex flex-col">
        {children}
      </main>
    </SidebarProvider>
  )
}
