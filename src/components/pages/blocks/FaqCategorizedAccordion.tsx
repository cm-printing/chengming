"use client"

import * as React from "react"
import {
  ChevronDown,
  CircleDollarSign,
  FileCheck2,
  HelpCircle,
  Package,
  Palette,
  Printer,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react"

export interface FaqEntry {
  question: string
  answer: string
}

export interface FaqCategoryGroup {
  category: string
  icon?: string
  items: FaqEntry[]
}

export interface FaqCategorizedAccordionProps {
  title?: string
  subtitle?: string
  surface?: "default" | "muted"
  mode?: "default" | "landing"
  categories?: FaqCategoryGroup[]
  items?: FaqEntry[]
}

const FAQ_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> =
  {
    package: Package,
    file: FileCheck2,
    palette: Palette,
    truck: Truck,
    dollar: CircleDollarSign,
    users: Users,
    printer: Printer,
    shield: ShieldCheck,
    help: HelpCircle,
  }

function FaqDetailsList({
  items,
  cardClass,
}: {
  items: FaqEntry[]
  cardClass: string
}) {
  return (
    <div className="space-y-3.5">
      {items.map((faq, idx) => (
        <details
          key={`${faq.question}-${idx}`}
          className={`group rounded-xl border border-border/60 px-5 transition-colors open:border-foreground/25 ${cardClass}`}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-medium text-foreground select-none sm:text-lg [&::-webkit-details-marker]:hidden">
            <span className="leading-snug group-hover:underline underline-offset-4">
              {faq.question}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4.5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="pb-4 pt-0.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  )
}

/**
 * 复刻 CalmUI FAQ 08：
 * 居中大标题 + 桌面端左侧主题分类侧栏 / 右侧圆角手风琴卡片（移动端自动按分类分组纵向堆叠）；
 * 使用原生非排他 <details>/<summary> 且禁止在 <summary> 内嵌套标题标签，兼容平铺 items 与分组 categories。
 */
export function FaqCategorizedAccordion({
  title,
  subtitle,
  surface = "default",
  mode = "landing",
  categories = [],
  items = [],
}: FaqCategorizedAccordionProps) {
  const validCategories = categories.filter(
    (g) => g && g.category && Array.isArray(g.items) && g.items.length > 0
  )
  const hasCategories = validCategories.length > 0
  const fallbackItems = Array.isArray(items) ? items : []

  const [activeCategory, setActiveCategory] = React.useState<string>(
    validCategories[0]?.category || ""
  )

  if (!hasCategories && fallbackItems.length === 0) return null

  const activeGroup =
    validCategories.find((g) => g.category === activeCategory) ||
    validCategories[0]

  const sectionBg =
    mode === "landing"
      ? surface === "muted"
        ? "border-y border-border/50 bg-muted/65 py-20 md:py-24"
        : "bg-background py-20 md:py-24"
      : "py-6"

  const cardClass =
    surface === "muted"
      ? "bg-background shadow-2xs"
      : "bg-muted/80"

  const headingId = React.useId()

  return (
    <section
      aria-labelledby={title ? headingId : undefined}
      className={`w-full text-foreground ${sectionBg}`}
    >
      <div
        className={
          mode === "landing"
            ? "container mx-auto px-4 sm:px-6 lg:px-8"
            : "w-full"
        }
      >
        {(title || subtitle) && (
          <div className="mx-auto max-w-3xl text-center">
            {title && (
              <h2
                id={headingId}
                className="font-heading text-balance text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-balance text-lg text-muted-foreground sm:text-xl md:tracking-[-0.01em]">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="mx-auto mt-12 max-w-5xl sm:mt-16">
          {hasCategories ? (
            <>
              {/* 移动端：纵向分类堆叠 */}
              <div className="flex flex-col divide-y divide-border md:hidden">
                {validCategories.map((group) => {
                  const IconComp =
                    FAQ_ICON_MAP[(group.icon || "").toLowerCase()] || HelpCircle
                  return (
                    <div
                      key={group.category}
                      className="py-8 first:pt-0 last:pb-0"
                    >
                      <div className="mb-4 flex items-center gap-2.5 pl-1">
                        <IconComp
                          className="size-5 shrink-0 text-foreground"
                          aria-hidden="true"
                        />
                        <span className="font-heading text-lg font-medium text-foreground">
                          {group.category}
                        </span>
                      </div>
                      <FaqDetailsList items={group.items} cardClass={cardClass} />
                    </div>
                  )
                })}
              </div>

              {/* 桌面端：左侧分类导航 + 右侧圆角问答手风琴 */}
              <div className="hidden gap-8 md:flex lg:gap-12">
                <div
                  role="tablist"
                  aria-orientation="vertical"
                  aria-label={title || "FAQ Topics"}
                  className="flex w-56 shrink-0 flex-col gap-2"
                >
                  {validCategories.map((group) => {
                    const IconComp =
                      FAQ_ICON_MAP[(group.icon || "").toLowerCase()] ||
                      HelpCircle
                    const isSelected = activeGroup?.category === group.category
                    return (
                      <button
                        key={group.category}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveCategory(group.category)}
                        className={`inline-flex h-11 cursor-pointer items-center justify-start gap-2.5 rounded-lg px-4 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                          isSelected
                            ? surface === "muted"
                              ? "bg-background text-foreground shadow-xs border border-border/70"
                              : "bg-secondary text-secondary-foreground"
                            : "text-foreground/70 hover:bg-accent/70 hover:text-foreground"
                        }`}
                      >
                        <IconComp
                          className="size-4.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{group.category}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="min-w-0 flex-1">
                  <FaqDetailsList
                    items={activeGroup?.items || []}
                    cardClass={cardClass}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-4xl">
              <FaqDetailsList items={fallbackItems} cardClass={cardClass} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
