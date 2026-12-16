"use client"

import * as React from "react"
import { Calendar, ChevronDown, ChevronRight } from "lucide-react"

export interface NewsPostItem {
  slug: string
  href: string
  title: string
  description: string
  categorySlug: string
  categoryLabel: string
  dateIso: string
  dateFormatted: string
  readTime: string
  isHot: boolean
  image: string
  alt: string
}

export interface NewsCategoryOption {
  slug: string
  label: string
}

export interface NewsBlogGridProps {
  lang: "zh" | "en"
  featuredPost?: NewsPostItem | null
  posts: NewsPostItem[]
  categories: NewsCategoryOption[]
}

type SortKey = "recommended" | "latest" | "popular"

export function NewsBlogGrid({
  lang,
  featuredPost,
  posts,
  categories,
}: NewsBlogGridProps) {
  const [sortBy, setSortBy] = React.useState<SortKey>("recommended")
  const [activeCategory, setActiveCategory] = React.useState<string>("all")

  const filteredAndSorted = React.useMemo(() => {
    const filtered =
      activeCategory === "all"
        ? posts
        : posts.filter((p) => p.categorySlug === activeCategory)

    const list = [...filtered]
    if (sortBy === "latest") {
      list.sort(
        (a, b) => new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime()
      )
    } else if (sortBy === "popular") {
      list.sort((a, b) => {
        if (a.isHot !== b.isHot) return a.isHot ? -1 : 1
        return new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime()
      })
    }
    return list
  }, [posts, activeCategory, sortBy])

  const isZh = lang === "zh"

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* 1. 顶部重要新闻横向卡片（宽度与下方 Blog 02 Grid 严格一致） */}
      {featuredPost && (
        <article className="group mb-14 overflow-hidden rounded-xl border border-border/80 bg-card transition-colors hover:border-foreground/30">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <a
              href={featuredPost.href}
              className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border/70 bg-muted/60 lg:col-span-7 lg:aspect-auto lg:min-h-[380px] lg:border-r lg:border-b-0"
            >
              <img
                src={featuredPost.image}
                alt={featuredPost.alt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </a>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-xs">
                    {isZh ? "重点要闻" : "Featured News"}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-border/70 bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {featuredPost.categoryLabel}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-2xl leading-snug font-semibold tracking-tight text-foreground sm:text-3xl">
                  <a
                    href={featuredPost.href}
                    className="underline-offset-4 hover:underline"
                  >
                    {featuredPost.title}
                  </a>
                </h2>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {featuredPost.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
                <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5" aria-hidden="true" />
                    <time dateTime={featuredPost.dateIso}>
                      {featuredPost.dateFormatted}
                    </time>
                  </span>
                  <span>·</span>
                  <span>{featuredPost.readTime}</span>
                </div>

                <a
                  href={featuredPost.href}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>{isZh ? "阅读重点报道" : "Read featured"}</span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* 2. CalmUI Blog 02 头部栏（左侧标题 + 分类切换 + 右侧排序 Select） */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            {isZh ? "最新资讯与动态" : "Recommended posts"}
          </h2>

          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`inline-flex h-8 cursor-pointer items-center rounded-full px-3.5 text-xs font-medium transition-colors ${
                  activeCategory === "all"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "border border-border/70 bg-secondary text-secondary-foreground hover:bg-accent"
                }`}
              >
                {isZh ? "全部动态" : "All"}
              </button>
              {categories.map((cat) => {
                const isActive = activeCategory === cat.slug
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`inline-flex h-8 cursor-pointer items-center rounded-full px-3.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "border border-border/70 bg-secondary text-secondary-foreground hover:bg-accent"
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* CalmUI Blog 02 右侧 180px 排序下拉框 */}
        <div className="relative w-full shrink-0 sm:w-[180px]">
          <label htmlFor="news-sort-select" className="sr-only">
            {isZh ? "排序方式" : "Sort posts"}
          </label>
          <select
            id="news-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            style={{ appearance: "none", WebkitAppearance: "none", MozAppearance: "none", backgroundImage: "none" }}
            className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-border bg-background pr-9 pl-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <option value="recommended">
              {isZh ? "综合推荐" : "Recommended"}
            </option>
            <option value="latest">{isZh ? "最新发布" : "Latest"}</option>
            <option value="popular">{isZh ? "热门关注" : "Popular"}</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      </div>

      {/* 3. CalmUI Blog 02 三列卡片网格 */}
      {filteredAndSorted.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAndSorted.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-lg border border-border/80 bg-card shadow-none transition-colors hover:border-foreground/30"
            >
              <a
                href={post.href}
                className="relative block aspect-video w-full overflow-hidden border-b border-border/70 bg-muted/60"
              >
                <img
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center rounded-full border border-border/70 bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground shadow-none">
                    {post.categoryLabel}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-xl leading-snug font-medium tracking-[-0.02em] text-foreground">
                  <a
                    href={post.href}
                    className="underline-offset-4 hover:underline"
                  >
                    {post.title}
                  </a>
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {post.description}
                </p>

                <div className="mt-auto pt-6">
                  <a
                    href={post.href}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground shadow-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span>{isZh ? "阅读全文" : "Read more"}</span>
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
          {isZh ? "该分类暂无动态内容。" : "No posts found in this category."}
        </div>
      )}
    </div>
  )
}
