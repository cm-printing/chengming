"use client"

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import type { Lang } from "@/lib/meta"
import { formatLocalizedUrl } from "@/lib/nav"
import { cn } from "@/lib/utils"

export interface HelpFaqItem {
  slug: string
  title: string
  summary?: string
  tags?: string[]
  category?: string
}

export interface HelpFaqAccordionProps {
  lang: Lang
  items: HelpFaqItem[]
  className?: string
}

export function HelpFaqAccordion({
  lang,
  items,
  className,
}: HelpFaqAccordionProps) {
  if (!items || items.length === 0) return null

  // 默认展开第 1 项
  const initialValue = items.length > 0 ? [items[0].slug] : []

  return (
    <div className={cn("rounded-2xl p-2 sm:p-3", className)}>
      <Accordion
        defaultValue={initialValue}
        multiple={false}
        hiddenUntilFound={true}
        className="w-full border"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.slug}
            value={item.slug}
            className="py-1 first:pt-0 last:pb-0"
          >
            <AccordionTrigger className="gap-3 text-left">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 pr-2">
                <Badge
                  variant="outline"
                  className="border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                >
                  FAQ
                </Badge>
                {item.tags && item.tags[0] && (
                  <Badge variant="secondary" className="hidden sm:inline-flex">
                    {item.tags[0]}
                  </Badge>
                )}
                <div className="link-underline-slide"> {item.title}</div>
              </div>
            </AccordionTrigger>

            <AccordionContent>
              <div className="flex flex-col gap-3 rounded-xl border bg-muted/30 p-3.5 text-sm sm:p-4">
                {/* 核心要点解答 */}
                {item.summary && (
                  <p className="text-sm leading-relaxed font-normal text-foreground/90 sm:text-sm">
                    {item.summary}
                  </p>
                )}

                {/* 底部信息：全量标签与直达链接 */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border/40 pt-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.tags &&
                      item.tags.length > 0 &&
                      item.tags.map((tag, tIdx) => (
                        <Badge
                          key={tIdx}
                          variant="secondary"
                          className="font-normal text-muted-foreground"
                        >
                          {tag}
                        </Badge>
                      ))}
                  </div>

                  <a
                    href={formatLocalizedUrl(lang, `/help/${item.slug}`)}
                    className="group/link link-underline-slide ml-auto inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors"
                  >
                    <span>
                      {lang === "zh"
                        ? "阅读完整技术指引"
                        : "Read full guidelines"}
                    </span>
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
