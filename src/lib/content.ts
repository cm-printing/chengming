import { getCollection, type CollectionEntry } from "astro:content"
import { parseEntryId, type Lang } from "./meta"

export { parseEntryId, type Lang }

export type ProductEntry = CollectionEntry<"products">
export type ProductCategoryEntry = CollectionEntry<"product_categories">
export type ProductProjectEntry = CollectionEntry<"product_projects">
export type MachineEntry = CollectionEntry<"machines">
export type MachineCategoryEntry = CollectionEntry<"machine_categories">
export type ArticleEntry = CollectionEntry<"articles">
export type ArticleCategoryEntry = CollectionEntry<"article_categories">
export type SettingsEntry = CollectionEntry<"settings">
export type PageEntry = CollectionEntry<"pages">
export type HelpCategoryEntry = CollectionEntry<"help_categories">
export type HelpArticleEntry = CollectionEntry<"help_articles">

// ==========================================
// 1. 产品体系 (Products & Categories & Projects)
// ==========================================

export interface ProductFilter {
  category?: string
  project?: string
  search?: string
  limit?: number
}

export async function getProducts(
  lang: Lang,
  filter?: ProductFilter
): Promise<ProductEntry[]> {
  const entries = await getCollection("products", (item) => {
    const meta = parseEntryId(item.id)
    if (meta.lang !== lang) return false
    if (filter?.category && item.data.category !== filter.category) return false
    if (filter?.project && item.data.project !== filter.project) return false
    if (filter?.search) {
      const q = filter.search.toLowerCase()
      const titleMatch = item.data.title.toLowerCase().includes(q)
      const descMatch = item.data.description?.toLowerCase().includes(q)
      const tagMatch = item.data.tags?.some((t) => t.toLowerCase().includes(q))
      if (!titleMatch && !descMatch && !tagMatch) return false
    }
    return true
  })

  // 按 SKU 或标题升序排序
  entries.sort((a, b) =>
    (a.data.sku || a.data.title).localeCompare(b.data.sku || b.data.title)
  )

  if (filter?.limit && filter.limit > 0) {
    return entries.slice(0, filter.limit)
  }
  return entries
}

export async function getProductBySlug(
  lang: Lang,
  slug: string
): Promise<ProductEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "products",
    (item) => item.id === targetId
  )
  return entries[0]
}

export async function getRelatedProducts(
  lang: Lang,
  currentSlug: string,
  category?: string,
  limit: number = 4
): Promise<ProductEntry[]> {
  const all = await getProducts(lang, { category })
  return all
    .filter((p) => parseEntryId(p.id).slug !== currentSlug)
    .slice(0, limit)
}

export async function getProductCategories(
  lang: Lang
): Promise<ProductCategoryEntry[]> {
  const entries = await getCollection("product_categories", (item) => {
    return parseEntryId(item.id).lang === lang
  })
  return entries.sort((a, b) => (a.data.weight ?? 100) - (b.data.weight ?? 100))
}

export async function getProductCategoryBySlug(
  lang: Lang,
  slug: string
): Promise<ProductCategoryEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "product_categories",
    (item) => item.id === targetId
  )
  return entries[0]
}

export async function getProductProjects(
  lang: Lang
): Promise<ProductProjectEntry[]> {
  const entries = await getCollection("product_projects", (item) => {
    return parseEntryId(item.id).lang === lang
  })
  return entries.sort((a, b) => (b.data.year ?? 0) - (a.data.year ?? 0))
}

export async function getProductProjectBySlug(
  lang: Lang,
  slug: string
): Promise<ProductProjectEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "product_projects",
    (item) => item.id === targetId
  )
  return entries[0]
}

// ==========================================
// 2. 机器体系 (Machines & Categories)
// ==========================================

export interface MachineFilter {
  category?: string
  for_sale?: boolean
  search?: string
  limit?: number
}

export async function getMachines(
  lang: Lang,
  filter?: MachineFilter
): Promise<MachineEntry[]> {
  const entries = await getCollection("machines", (item) => {
    const meta = parseEntryId(item.id)
    if (meta.lang !== lang) return false
    if (filter?.category && item.data.category !== filter.category) return false
    if (
      typeof filter?.for_sale === "boolean" &&
      item.data.for_sale !== filter.for_sale
    ) {
      return false
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase()
      const titleMatch = item.data.title.toLowerCase().includes(q)
      const brandMatch = item.data.brand?.toLowerCase().includes(q)
      const descMatch = item.data.description?.toLowerCase().includes(q)
      if (!titleMatch && !brandMatch && !descMatch) return false
    }
    return true
  })

  // 按出厂年份降序或标题升序
  entries.sort((a, b) => {
    const getYear = (specs?: { label: string; value: string }[] | null) => {
      if (!Array.isArray(specs)) return 0
      const item = specs.find(
        (s) =>
          s.label?.includes("年") ||
          s.label?.toLowerCase().includes("year") ||
          s.label?.toLowerCase().includes("出厂")
      )
      if (!item) return 0
      const match = item.value?.match(/\d{4}/)
      return match ? parseInt(match[0], 10) : 0
    }
    return getYear(b.data.specs) - getYear(a.data.specs)
  })

  if (filter?.limit && filter.limit > 0) {
    return entries.slice(0, filter.limit)
  }
  return entries
}

export async function getMachineBySlug(
  lang: Lang,
  slug: string
): Promise<MachineEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "machines",
    (item) => item.id === targetId
  )
  return entries[0]
}

export async function getMachineCategories(
  lang: Lang
): Promise<MachineCategoryEntry[]> {
  const entries = await getCollection("machine_categories", (item) => {
    return parseEntryId(item.id).lang === lang
  })
  return entries.sort((a, b) => (a.data.weight ?? 100) - (b.data.weight ?? 100))
}

export async function getMachineCategoryBySlug(
  lang: Lang,
  slug: string
): Promise<MachineCategoryEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "machine_categories",
    (item) => item.id === targetId
  )
  return entries[0]
}

// ==========================================
// 3. 专栏文章体系 (Articles & Categories)
// ==========================================

export interface ArticleFilter {
  category?: string
  is_hot?: boolean
  draft?: boolean
  search?: string
  limit?: number
}

export async function getArticles(
  lang: Lang,
  filter?: ArticleFilter
): Promise<ArticleEntry[]> {
  const entries = await getCollection("articles", (item) => {
    const meta = parseEntryId(item.id)
    if (meta.lang !== lang) return false
    // 默认过滤草稿
    if (!filter?.draft && item.data.draft) return false
    if (filter?.category && item.data.category !== filter.category) return false
    if (
      typeof filter?.is_hot === "boolean" &&
      item.data.is_hot !== filter.is_hot
    ) {
      return false
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase()
      const titleMatch = item.data.title.toLowerCase().includes(q)
      const descMatch = item.data.description?.toLowerCase().includes(q)
      const tagMatch = item.data.tags?.some((t) => t.toLowerCase().includes(q))
      if (!titleMatch && !descMatch && !tagMatch) return false
    }
    return true
  })

  // 按日期降序排列
  entries.sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  )

  if (filter?.limit && filter.limit > 0) {
    return entries.slice(0, filter.limit)
  }
  return entries
}

export async function getArticleBySlug(
  lang: Lang,
  slug: string
): Promise<ArticleEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "articles",
    (item) => item.id === targetId
  )
  return entries[0]
}

export async function getArticleCategories(
  lang: Lang
): Promise<ArticleCategoryEntry[]> {
  const entries = await getCollection("article_categories", (item) => {
    return parseEntryId(item.id).lang === lang
  })
  return entries.sort((a, b) => (a.data.weight ?? 100) - (b.data.weight ?? 100))
}

export async function getArticleCategoryBySlug(
  lang: Lang,
  slug: string
): Promise<ArticleCategoryEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "article_categories",
    (item) => item.id === targetId
  )
  return entries[0]
}

export async function getAdjacentArticles(
  lang: Lang,
  currentSlug: string
): Promise<{ prev?: ArticleEntry; next?: ArticleEntry }> {
  const all = await getArticles(lang)
  const idx = all.findIndex(
    (item) => parseEntryId(item.id).slug === currentSlug
  )
  if (idx === -1) return {}
  return {
    prev: idx > 0 ? all[idx - 1] : undefined,
    next: idx < all.length - 1 ? all[idx + 1] : undefined,
  }
}

export async function getRelatedArticles(
  lang: Lang,
  currentSlug: string,
  category?: string,
  limit: number = 3
): Promise<ArticleEntry[]> {
  const all = await getArticles(lang, { category })
  return all
    .filter((a) => parseEntryId(a.id).slug !== currentSlug)
    .slice(0, limit)
}

// ==========================================
// 4. 全局设置 (Site Info, Navigation, Footer)
// ==========================================

export async function getSettings(lang: Lang) {
  const settingsList = await getCollection("settings")
  const siteInfoEntry = settingsList.find((s) => s.id === "site_info")
  const navigationEntry = settingsList.find((s) => s.id === "navigation")
  const footerEntry = settingsList.find((s) => s.id === "footer")

  return {
    site_info: siteInfoEntry?.data[lang] ?? {},
    navigation: navigationEntry?.data[lang] ?? { menu: [] },
    footer: footerEntry?.data[lang] ?? {},
  }
}

export async function getSiteInfo(lang: Lang) {
  const settings = await getSettings(lang)
  return settings.site_info
}

export async function getNavigation(lang: Lang) {
  const settings = await getSettings(lang)
  return settings.navigation
}

export async function getFooter(lang: Lang) {
  const settings = await getSettings(lang)
  return settings.footer
}

// ==========================================
// 5. 独立普通页面 (Pages & Dynamic Blocks)
// ==========================================

export async function getPages(lang: Lang): Promise<PageEntry[]> {
  return await getCollection(
    "pages",
    (item) => parseEntryId(item.id).lang === lang
  )
}

export async function getPageBySlug(
  lang: Lang,
  slug: string
): Promise<PageEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection("pages", (item) => item.id === targetId)
  return entries[0]
}

// ==========================================
// 6. 帮助中心与文档体系 (Help Categories & Articles)
// ==========================================

export interface HelpArticleFilter {
  category?: string
  is_faq?: boolean
  search?: string
  limit?: number
}

export async function getHelpCategories(
  lang: Lang
): Promise<HelpCategoryEntry[]> {
  const entries = await getCollection("help_categories", (item) => {
    return parseEntryId(item.id).lang === lang
  })
  return entries.sort((a, b) => (a.data.weight ?? 100) - (b.data.weight ?? 100))
}

export async function getHelpCategoryBySlug(
  lang: Lang,
  slug: string
): Promise<HelpCategoryEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "help_categories",
    (item) => item.id === targetId
  )
  return entries[0]
}

export async function getHelpArticles(
  lang: Lang,
  filter?: HelpArticleFilter
): Promise<HelpArticleEntry[]> {
  const entries = await getCollection("help_articles", (item) => {
    const meta = parseEntryId(item.id)
    if (meta.lang !== lang) return false
    if (filter?.category && item.data.category !== filter.category) return false
    if (
      typeof filter?.is_faq === "boolean" &&
      item.data.is_faq !== filter.is_faq
    ) {
      return false
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase()
      const titleMatch = item.data.title.toLowerCase().includes(q)
      const summaryMatch = item.data.summary?.toLowerCase().includes(q)
      const tagMatch = item.data.tags?.some((t) => t.toLowerCase().includes(q))
      if (!titleMatch && !summaryMatch && !tagMatch) return false
    }
    return true
  })

  // 按权重升序，权重相同按标题排序
  entries.sort(
    (a, b) =>
      (a.data.weight ?? 100) - (b.data.weight ?? 100) ||
      a.data.title.localeCompare(b.data.title)
  )

  if (filter?.limit && filter.limit > 0) {
    return entries.slice(0, filter.limit)
  }
  return entries
}

export async function getHelpArticleBySlug(
  lang: Lang,
  slug: string
): Promise<HelpArticleEntry | undefined> {
  const targetId = `${lang}/${slug}`
  const entries = await getCollection(
    "help_articles",
    (item) => item.id === targetId
  )
  return entries[0]
}

export async function getAdjacentHelpArticles(
  lang: Lang,
  currentSlug: string,
  category?: string
): Promise<{ prev?: HelpArticleEntry; next?: HelpArticleEntry }> {
  const all = await getHelpArticles(lang, { category })
  const idx = all.findIndex(
    (item) => parseEntryId(item.id).slug === currentSlug
  )
  if (idx === -1) return {}
  return {
    prev: idx > 0 ? all[idx - 1] : undefined,
    next: idx < all.length - 1 ? all[idx + 1] : undefined,
  }
}
