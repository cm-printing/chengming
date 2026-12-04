"use client"

import * as React from "react"
import {
  formatLocalizedUrl,
  resolveNavUrl,
  type MenuItem,
  type SubMenuItem,
} from "@/lib/nav"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"

export type DropdownMenuData = Extract<MenuItem, { type: "dropdown" }>

export interface DesktopDropdownPanelProps {
  lang: Lang
  item: DropdownMenuData
}

/**
 * 纯排版画册风全宽二级菜单内容面板（复刻 Shadcnblocks navbar10 布局）
 * - 二级面板内零装饰图标，强化大字号标题层级与摄影留白
 * - 全部左右图文结构采用 items-stretch，确保菜单列与预览图严格上下齐平
 * - 保留纯 CSS :has() 同级变暗悬停聚焦（0 JS 卡顿）
 */
export function DesktopDropdownPanel({
  lang,
  item,
}: DesktopDropdownPanelProps) {
  const formatSubUrl = React.useCallback(
    (sub: SubMenuItem) =>
      formatLocalizedUrl(lang, resolveNavUrl(sub, item.base_path)),
    [lang, item.base_path]
  )

  switch (item.layout) {
    case "preview-grid":
      return (
        <ServicesPreviewPanel
          lang={lang}
          item={item}
          formatSubUrl={formatSubUrl}
        />
      )
    case "products-preview":
      return (
        <ProductsPreviewPanel
          lang={lang}
          item={item}
          formatSubUrl={formatSubUrl}
        />
      )
    case "showcase-split":
      return (
        <HelpShowcasePanel
          lang={lang}
          item={item}
          formatSubUrl={formatSubUrl}
        />
      )
    case "featured-banners":
      return (
        <CompanyBannersPanel
          lang={lang}
          item={item}
          formatSubUrl={formatSubUrl}
        />
      )
    default:
      return (
        <ServicesPreviewPanel
          lang={lang}
          item={item}
          formatSubUrl={formatSubUrl}
        />
      )
  }
}

interface PanelInnerProps {
  lang: Lang
  item: DropdownMenuData
  formatSubUrl: (sub: SubMenuItem) => string
}

/**
 * 模板 A：Services（无图标画册排版 + 右侧等高偏移悬浮预览框）
 * - 左右列通过 items-stretch 严格上下齐平，无多余下伸错位
 */
function ServicesPreviewPanel({ lang, item, formatSubUrl }: PanelInnerProps) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const previewItems = item.sub_menu
  const activeItem = previewItems[activeIndex] ?? previewItems[0]

  return (
    <div className="mx-auto w-full max-w-7xl px-8 py-9">
      <div className="grid grid-cols-12 items-stretch gap-10">
        {/* 左侧 7 列：2×3 大气纯文字标题+简介 + 底部总览入口 */}
        <div className="col-span-7 flex flex-col justify-between gap-7">
          <ul className="grid list-none grid-cols-2 gap-x-9 gap-y-7 [&:has(a:hover)_a:not(:hover)]:opacity-45">
            {previewItems.map((sub, idx) => (
              <li key={idx}>
                <a
                  href={formatSubUrl(sub)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group/item flex w-full flex-col items-start gap-1.5 transition-opacity duration-300"
                >
                  <span className="font-heading text-[17px] leading-snug font-semibold tracking-tight text-foreground transition-colors group-hover/item:text-primary">
                    {sub.label}
                  </span>
                  {sub.description && (
                    <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {sub.description}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          {item.overview_label && (
            <div className="border-t border-border/60 pt-4">
              <a
                href={formatLocalizedUrl(lang, item.base_path)}
                className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                <span>{item.overview_label}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          )}
        </div>

        {/* 右侧 5 列：与左侧严格上下齐平 (h-full) 的偏移预览图 */}
        <div className="col-span-5 flex flex-col">
          <div className="relative h-full min-h-[296px] w-full flex-1 overflow-hidden rounded-lg bg-muted">
            {activeItem && (
              <div className="relative z-20 flex items-center justify-between px-5 pt-4">
                <span className="font-heading text-sm font-semibold tracking-tight text-foreground">
                  {activeItem.label}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(previewItems.length).padStart(2, "0")}
                </span>
              </div>
            )}

            {previewItems.map((sub, idx) => {
              const isCurrent = idx === activeIndex
              if (!sub.image) return null
              return (
                <div
                  key={idx}
                  aria-hidden={!isCurrent}
                  className={cn(
                    "absolute top-12 right-0 bottom-0 left-10 overflow-hidden rounded-tl-md border-t border-l border-border/80 bg-background shadow-md transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]",
                    isCurrent
                      ? "z-10 translate-y-0 opacity-100"
                      : "pointer-events-none z-0 translate-y-4 opacity-0"
                  )}
                >
                  <img
                    src={sub.image}
                    alt={sub.label}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-center"
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * 模板 B（Products 12 列三段全宽混合版）：
 * - 左 3 列装订方式 (7项) + 中 5 列书刊品类 (10项) + 右 4 列等高实时切图偏移预览框
 * - 三栏通过 items-stretch 严格上下齐平，零图标纯大气文字排版
 */
function ProductsPreviewPanel({ lang, item, formatSubUrl }: PanelInnerProps) {
  const groups = item.groups ?? []
  const bindingGroup = groups[0]
  const applicationGroup = groups[1]

  const allPreviewItems = React.useMemo(() => {
    return [
      ...(bindingGroup?.items ?? []),
      ...(applicationGroup?.items ?? []),
    ]
  }, [bindingGroup, applicationGroup])

  const [activeIndex, setActiveIndex] = React.useState(0)
  const activeItem = allPreviewItems[activeIndex] ?? allPreviewItems[0]
  const bindingCount = bindingGroup?.items.length ?? 0

  return (
    <div className="mx-auto w-full max-w-7xl px-8 py-9">
      <div className="grid grid-cols-12 items-stretch gap-8">
        {/* 左 3 列：按装订方式 (7 项) */}
        {bindingGroup && (
          <div className="col-span-3 flex flex-col justify-between">
            <div>
              <p className="mb-4 border-b border-border/60 pb-2.5 font-heading text-sm font-bold tracking-wide text-foreground">
                {bindingGroup.title}
              </p>
              <ul className="flex list-none flex-col gap-3 [&:has(a:hover)_a:not(:hover)]:opacity-45">
                {bindingGroup.items.map((sub, idx) => (
                  <li key={idx}>
                    <a
                      href={formatSubUrl(sub)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      className="block font-heading text-[15px] leading-snug font-semibold tracking-tight text-foreground/90 transition-all duration-300 hover:text-primary"
                    >
                      {sub.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {bindingGroup.footer_link && (
              <div className="mt-6 border-t border-border/60 pt-3.5">
                <a
                  href={formatLocalizedUrl(lang, bindingGroup.footer_link.url)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  <span>{bindingGroup.footer_link.label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            )}
          </div>
        )}

        {/* 中 5 列：按书刊品类 / 场景 (10 项双列排版) */}
        {applicationGroup && (
          <div className="col-span-5 flex flex-col justify-between border-l border-border/60 pl-8">
            <div>
              <p className="mb-4 border-b border-border/60 pb-2.5 font-heading text-sm font-bold tracking-wide text-foreground">
                {applicationGroup.title}
              </p>
              <ul className="grid list-none grid-cols-2 gap-x-6 gap-y-3 [&:has(a:hover)_a:not(:hover)]:opacity-45">
                {applicationGroup.items.map((sub, idx) => {
                  const previewIdx = bindingCount + idx
                  return (
                    <li key={idx}>
                      <a
                        href={formatSubUrl(sub)}
                        onMouseEnter={() => setActiveIndex(previewIdx)}
                        onFocus={() => setActiveIndex(previewIdx)}
                        className="block truncate font-heading text-[15px] leading-snug font-semibold tracking-tight text-foreground/90 transition-all duration-300 hover:text-primary"
                      >
                        {sub.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>

            {applicationGroup.footer_link && (
              <div className="mt-6 border-t border-border/60 pt-3.5">
                <a
                  href={formatLocalizedUrl(
                    lang,
                    applicationGroup.footer_link.url
                  )}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  <span>{applicationGroup.footer_link.label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            )}
          </div>
        )}

        {/* 右 4 列：与左、中两栏严格上下齐平 (h-full) 的偏移预览卡 */}
        <div className="col-span-4 flex flex-col">
          <div className="relative h-full min-h-[304px] w-full flex-1 overflow-hidden rounded-lg bg-muted">
            {activeItem && (
              <div className="relative z-20 flex flex-col gap-0.5 px-5 pt-4">
                <span className="font-heading text-base font-semibold tracking-tight text-foreground">
                  {activeItem.label}
                </span>
                {activeItem.description && (
                  <span className="line-clamp-1 text-xs text-muted-foreground">
                    {activeItem.description}
                  </span>
                )}
              </div>
            )}

            {allPreviewItems.map((sub, idx) => {
              const isCurrent = idx === activeIndex
              if (!sub.image) return null
              return (
                <div
                  key={idx}
                  aria-hidden={!isCurrent}
                  className={cn(
                    "absolute top-16 right-0 bottom-0 left-7 overflow-hidden rounded-tl-md border-t border-l border-border/80 bg-background shadow-md transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]",
                    isCurrent
                      ? "z-10 translate-y-0 opacity-100"
                      : "pointer-events-none z-0 translate-y-4 opacity-0"
                  )}
                >
                  <img
                    src={sub.image}
                    alt={sub.label}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-center"
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * 模板 C：Help（左侧 2 组大气纯排版指南列 + 右侧严格上下齐平的居中图文展示卡）
 */
function HelpShowcasePanel({ lang, item, formatSubUrl }: PanelInnerProps) {
  const groups = item.groups ?? []
  const showcase = item.showcase_card

  return (
    <div className="mx-auto w-full max-w-7xl px-8 py-9">
      <div className="grid grid-cols-12 items-stretch gap-10">
        {/* 左侧 7 列：2 组垂直分类链接（大气分组标题 + 无图标纯文字 + 同级变暗） */}
        <div className="col-span-7 grid grid-cols-2 gap-9 [&:has(a:hover)_a:not(:hover)]:opacity-45">
          {groups.map((group, gIdx) => (
            <div key={gIdx} className="flex flex-col">
              <p className="mb-5 border-b border-border/60 pb-2.5 font-heading text-sm font-bold tracking-wide text-foreground">
                {group.title}
              </p>
              <ul className="flex list-none flex-col gap-6">
                {group.items.map((sub, sIdx) => (
                  <li key={sIdx}>
                    <a
                      href={formatSubUrl(sub)}
                      className="group/item flex w-full flex-col items-start gap-1.5 transition-opacity duration-300"
                    >
                      <span className="font-heading text-[17px] leading-snug font-semibold tracking-tight text-foreground transition-colors group-hover/item:text-primary">
                        {sub.label}
                      </span>
                      {sub.description && (
                        <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {sub.description}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 右侧 5 列：与左侧严格上下齐平 (h-full) 的居中图文展示卡 */}
        {showcase && (
          <div className="col-span-5 flex flex-col">
            <a
              href={formatLocalizedUrl(lang, showcase.url)}
              className="group/card relative flex h-full min-h-[296px] w-full flex-1 flex-col items-center justify-between overflow-hidden rounded-lg bg-muted pt-7 text-center transition-colors hover:bg-muted/80"
            >
              <div className="flex flex-col items-center gap-1.5 px-6">
                <span className="font-heading text-xl font-bold tracking-tight text-foreground">
                  {showcase.title}
                </span>
                {showcase.subtitle && (
                  <span className="text-sm text-muted-foreground">
                    {showcase.subtitle}
                  </span>
                )}
              </div>

              {showcase.image && (
                <div className="mt-6 aspect-[16/10] w-[84%] overflow-hidden rounded-t-md border-x border-t border-border/70 bg-background shadow-sm">
                  <img
                    src={showcase.image}
                    alt={showcase.title}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/card:scale-[1.03]"
                  />
                </div>
              )}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * 模板 D：Company（顶部 2 张 aspect-[16/7] 黄金宽画幅摄影卡 + 底部 4 列无图标入口）
 * - 文字沉底左下角配合底部渐隐暗幕，上方大片实景画面完整无遮挡
 * - 底部 4 列：车间机器列表 / 公司新闻 / ISO 色彩与品质认证 / 申请免费打样
 */
function CompanyBannersPanel({ lang, item, formatSubUrl }: PanelInnerProps) {
  const featuredCards = item.featured_cards ?? []
  const bottomStrip = item.bottom_strip ?? item.sub_menu

  return (
    <div className="mx-auto w-full max-w-7xl px-8 py-9">
      <div className="flex flex-col">
        {/* 顶部：2 张 aspect-[16/7] 舒展宽画幅摄影横幅（无图标，文字沉底左下角） */}
        {featuredCards.length > 0 && (
          <div className="grid grid-cols-2 gap-6 pb-7">
            {featuredCards.map((card, idx) => (
              <a
                key={idx}
                href={formatLocalizedUrl(lang, card.url)}
                className="group/banner relative flex aspect-[16/7] w-full items-end overflow-hidden rounded-xl bg-neutral-900 p-7"
              >
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.label}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/banner:scale-[1.03]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300 group-hover/banner:opacity-90"
                />
                <div className="relative z-10 flex max-w-md flex-col gap-1.5">
                  <span className="font-heading text-xl font-bold tracking-tight text-white xl:text-2xl">
                    {card.label}
                  </span>
                  <span className="line-clamp-2 text-sm leading-relaxed font-medium text-white/85">
                    {card.description}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* 水平分隔线 */}
        <div className="h-px w-full bg-border" />

        {/* 底部：4 列无图标纯排版入口（机器 / 公司新闻 / ISO 认证 / 免费打样）+ 同级变暗 */}
        <ul className="grid list-none grid-cols-4 gap-8 pt-7 [&:has(a:hover)_a:not(:hover)]:opacity-45">
          {bottomStrip.map((sub, idx) => (
            <li key={idx}>
              <a
                href={formatSubUrl(sub)}
                className="group/strip flex w-full flex-col items-start gap-1.5 transition-opacity duration-300"
              >
                <span className="font-heading text-base leading-snug font-semibold tracking-tight text-foreground transition-colors group-hover/strip:text-primary">
                  {sub.label}
                </span>
                {sub.description && (
                  <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {sub.description}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
