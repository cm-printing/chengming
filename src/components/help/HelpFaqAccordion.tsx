"use client"

import * as React from "react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import type { Lang } from "@/lib/meta"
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
    <div
      className={cn(
        "rounded-2xl border border-border/80 bg-card p-2 sm:p-3 shadow-2xs",
        className
      )}
    >
      <Accordion
        defaultValue={initialValue}
        multiple={false}
        hiddenUntilFound={true}
        className="w-full divide-y divide-border/60"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.slug}
            value={item.slug}
            className="border-none py-1 first:pt-0 last:pb-0"
          >
            <AccordionTrigger className="gap-3 text-left">
              <div className="flex items-center gap-2.5 flex-1 min-w-0 pr-2">
                <Badge
                  variant="outline"
                  className="border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] px-1.5 py-0 shrink-0 font-mono"
                >
                  FAQ
                </Badge>
                {item.tags && item.tags[0] && (
                  <Badge
                    variant="secondary"
                    className="text-[10px] px-1.5 py-0 bg-secondary text-secondary-foreground shrink-0 hidden sm:inline-flex"
                  >
                    {item.tags[0]}
                  </Badge>
                )}
                <span className="font-heading text-sm sm:text-base font-bold text-foreground truncate group-hover/accordion-trigger:text-primary transition-colors">
                  {item.title}
                </span>
              </div>
            </AccordionTrigger>

            <AccordionContent>
              <div className="flex flex-col gap-3 rounded-xl bg-muted/30 p-3.5 sm:p-4 border border-border/50 text-sm">
                {/* 核心要点解答 */}
                {item.summary && (
                  <p className="text-foreground/90 leading-relaxed font-normal text-xs sm:text-sm">
                    {item.summary}
                  </p>
                )}

                {/* 底部信息：全量标签与直达链接 */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-border/40">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.tags &&
                      item.tags.length > 0 &&
                      item.tags.map((tag, tIdx) => (
                        <Badge
                          key={tIdx}
                          variant="secondary"
                          className="text-[10px] px-1.5 py-0 font-normal bg-background/80 text-muted-foreground border border-border/60"
                        >
                          {tag}
                        </Badge>
                      ))}
                  </div>

                  <a
                    href={`/${lang}/help/${item.slug}`}
                    className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors ml-auto shrink-0"
                  >
                    <span>
                      {lang === "zh" ? "阅读完整技术指引" : "Read full guidelines"}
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
