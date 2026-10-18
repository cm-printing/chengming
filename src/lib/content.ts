import { getCollection, type CollectionEntry } from "astro:content"

export type Lang = "zh" | "en"

export type ProductEntry = CollectionEntry<"products">
export type ProductCategoryEntry = CollectionEntry<"product_categories">
export type ProductProjectEntry = CollectionEntry<"product_projects">
export type MachineEntry = CollectionEntry<"machines">
export type MachineCategoryEntry = CollectionEntry<"machine_categories">
export type ArticleEntry = CollectionEntry<"articles">
export type ArticleCategoryEntry = CollectionEntry<"article_categories">
export type SettingsEntry = CollectionEntry<"settings">

/**
 * 分解 entry.id 为语言与 slug
 * 例: "zh/hardcover" => { lang: "zh", slug: "hardcover" }
 */
export function parseEntryId(id: string): { lang: Lang; slug: string } {
  const parts = id.split("/")
  const lang = parts[0] === "en" ? "en" : "zh"
  const slug = parts.slice(1).join("/")
  return { lang, slug }
}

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
  entries.sort((a, b) => (a.data.sku || a.data.title).localeCompare(b.data.sku || b.data.title))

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
  const entries = await getCollection("products", (item) => item.id === targetId)
  return entries[0]
}

export async function getRelatedProducts(
  lang: Lang,
  currentSlug: string,
  category?: string,
  limit: number = 4
): Promise<ProductEntry[]> {
  const all = await getProducts(lang, { category })
  return all.filter((p) => parseEntryId(p.id).slug !== currentSlug).slice(0, limit)
}

export async function getProductCategories(lang: Lang): Promise<ProductCategoryEntry[]> {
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
  const entries = await getCollection("product_categories", (item) => item.id === targetId)
  return entries[0]
}

export async function getProductProjects(lang: Lang): Promise<ProductProjectEntry[]> {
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
  const entries = await getCollection("product_projects", (item) => item.id === targetId)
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
    if (typeof filter?.for_sale === "boolean" && item.data.for_sale !== filter.for_sale) {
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
  entries.sort((a, b) => (b.data.specs?.year ?? 0) - (a.data.specs?.year ?? 0))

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
  const entries = await getCollection("machines", (item) => item.id === targetId)
  return entries[0]
}

export async function getMachineCategories(lang: Lang): Promise<MachineCategoryEntry[]> {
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
  const entries = await getCollection("machine_categories", (item) => item.id === targetId)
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
    if (typeof filter?.is_hot === "boolean" && item.data.is_hot !== filter.is_hot) {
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
  entries.sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime())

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
  const entries = await getCollection("articles", (item) => item.id === targetId)
  return entries[0]
}

export async function getArticleCategories(lang: Lang): Promise<ArticleCategoryEntry[]> {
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
  const entries = await getCollection("article_categories", (item) => item.id === targetId)
  return entries[0]
}

export async function getAdjacentArticles(
  lang: Lang,
  currentSlug: string
): Promise<{ prev?: ArticleEntry; next?: ArticleEntry }> {
  const all = await getArticles(lang)
  const idx = all.findIndex((item) => parseEntryId(item.id).slug === currentSlug)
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
  return all.filter((a) => parseEntryId(a.id).slug !== currentSlug).slice(0, limit)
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
