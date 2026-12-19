import { getFooter, getNavigation, type Lang } from "./content"
import { resolveImageSrc } from "./media"
import type {
  MenuItem,
  SubMenuItem,
  SubMenuGroup,
  FeaturedNavCard,
  ShowcaseNavCard,
  FooterData,
  FooterColumn,
  FooterColumnLink,
  FooterColumnSection,
} from "./nav"

interface RawCmsLinkItem {
  label?: string | null
  description?: string | null
  url?: string | null
  image?: string | null
}

interface RawCmsGroup {
  title?: string | null
  items?: RawCmsLinkItem[] | null
  footer_link?: {
    label?: string | null
    url?: string | null
  } | null
}

interface RawCmsShowcaseCard {
  title?: string | null
  subtitle?: string | null
  url?: string | null
  image?: string | null
}

interface RawCmsMenuEntry {
  type?: string | null
  label?: string | null
  url?: string | null
  base_path?: string | null
  overview_label?: string | null
  items?: RawCmsLinkItem[] | null
  groups?: RawCmsGroup[] | null
  showcase_card?: RawCmsShowcaseCard | null
  featured_cards?: RawCmsLinkItem[] | null
  bottom_strip?: RawCmsLinkItem[] | null
}

/**
 * 解析 CMS 中保存的本地图片路径（@/assets/media/...）为带内容哈希的静态 URL
 */
function resolveCmsImage(raw?: string | null): string | undefined {
  if (!raw || typeof raw !== "string" || !raw.trim()) return undefined
  return resolveImageSrc(raw) || "/placeholder.svg"
}

function mapCmsLinks(rawItems?: RawCmsLinkItem[] | null): SubMenuItem[] {
  if (!Array.isArray(rawItems)) return []
  return rawItems
    .filter((item): item is RawCmsLinkItem => Boolean(item && item.label && item.url))
    .map((item) => ({
      type: "custom_link" as const,
      label: String(item.label).trim(),
      url: String(item.url).trim(),
      description: item.description ? String(item.description).trim() : undefined,
      image: resolveCmsImage(item.image),
    }))
}

function mapCmsGroups(rawGroups?: RawCmsGroup[] | null): SubMenuGroup[] {
  if (!Array.isArray(rawGroups)) return []
  return rawGroups
    .filter((g): g is RawCmsGroup => Boolean(g && g.title))
    .map((group, idx) => {
      const footerLabel = group.footer_link?.label?.trim()
      const footerUrl = group.footer_link?.url?.trim()
      return {
        title: String(group.title).trim(),
        accent: idx === 0 ? ("primary" as const) : ("amber" as const),
        items: mapCmsLinks(group.items),
        footer_link:
          footerLabel && footerUrl
            ? { label: footerLabel, url: footerUrl }
            : undefined,
      }
    })
}

function mapCmsFeaturedCards(
  rawCards?: RawCmsLinkItem[] | null
): FeaturedNavCard[] {
  if (!Array.isArray(rawCards)) return []
  return rawCards
    .filter((card): card is RawCmsLinkItem => Boolean(card && card.label && card.url))
    .map((card) => ({
      label: String(card.label).trim(),
      description: card.description ? String(card.description).trim() : "",
      url: String(card.url).trim(),
      image: resolveCmsImage(card.image),
    }))
}

function mapCmsShowcaseCard(
  rawCard?: RawCmsShowcaseCard | null
): ShowcaseNavCard | undefined {
  if (!rawCard || !rawCard.title || !rawCard.url) return undefined
  return {
    title: String(rawCard.title).trim(),
    subtitle: rawCard.subtitle ? String(rawCard.subtitle).trim() : undefined,
    url: String(rawCard.url).trim(),
    image: resolveCmsImage(rawCard.image),
  }
}

/**
 * 将 Sveltia CMS `navigation.json` 中的可变类型条目安全转换为强类型 MenuItem
 */
function mapCmsMenuEntry(entry: RawCmsMenuEntry): MenuItem | null {
  if (!entry || !entry.label) return null
  const label = String(entry.label).trim()
  const basePath = entry.base_path ? String(entry.base_path).trim() : "/"
  const overviewLabel = entry.overview_label
    ? String(entry.overview_label).trim()
    : undefined

  switch (entry.type) {
    case "single_link": {
      if (!entry.url) return null
      return {
        type: "single_link",
        label,
        url: String(entry.url).trim(),
      }
    }

    case "preview_grid": {
      const subMenu = mapCmsLinks(entry.items)
      return {
        type: "dropdown",
        label,
        base_path: basePath,
        overview_label: overviewLabel,
        layout: "preview-grid",
        sub_menu: subMenu,
      }
    }

    case "products_preview": {
      const groups = mapCmsGroups(entry.groups)
      const subMenu = groups.flatMap((g) => g.items)
      return {
        type: "dropdown",
        label,
        base_path: basePath,
        overview_label: overviewLabel,
        layout: "products-preview",
        sub_menu: subMenu,
        groups,
      }
    }

    case "showcase_split": {
      const flatItems = mapCmsLinks(entry.items)
      const fallbackItems = mapCmsGroups(entry.groups).flatMap((g) => g.items)
      const subMenu = flatItems.length > 0 ? flatItems : fallbackItems
      return {
        type: "dropdown",
        label,
        base_path: basePath,
        overview_label: overviewLabel,
        layout: "showcase-split",
        sub_menu: subMenu,
        showcase_card: mapCmsShowcaseCard(entry.showcase_card),
      }
    }

    case "featured_banners": {
      const featuredCards = mapCmsFeaturedCards(entry.featured_cards)
      const bottomStrip = mapCmsLinks(entry.bottom_strip)

      // 为移动端与路由激活态合并去重子菜单（保留双横幅 + 底部入口）
      const seenUrls = new Set<string>()
      const mergedSubMenu: SubMenuItem[] = []
      for (const card of featuredCards) {
        if (!seenUrls.has(card.url)) {
          seenUrls.add(card.url)
          mergedSubMenu.push({
            type: "custom_link",
            label: card.label,
            description: card.description,
            url: card.url,
            image: card.image,
          })
        }
      }
      for (const link of bottomStrip) {
        if (link.type === "custom_link" && !seenUrls.has(link.url)) {
          seenUrls.add(link.url)
          mergedSubMenu.push(link)
        }
      }

      return {
        type: "dropdown",
        label,
        base_path: basePath,
        overview_label: overviewLabel,
        layout: "featured-banners",
        sub_menu: mergedSubMenu,
        featured_cards: featuredCards,
        bottom_strip: bottomStrip,
      }
    }

    default:
      return null
  }
}

/**
 * 兜底默认导航（仅在 navigation.json 意外为空时启用，防止静态构建崩溃）
 */
function getFallbackNavigation(lang: Lang): MenuItem[] {
  const isZh = lang === "zh"
  return [
    { type: "single_link", label: isZh ? "产品中心" : "Products", url: "/products" },
    { type: "single_link", label: isZh ? "帮助中心" : "Help", url: "/help" },
    { type: "single_link", label: isZh ? "关于我们" : "About Us", url: "/about-us" },
    { type: "single_link", label: isZh ? "联系我们" : "Contact Us", url: "/contact" },
  ]
}

/**
 * 从 Sveltia CMS 管理的 `src/content/settings/navigation.json` 读取并构建强类型 Header 导航树
 */
export async function getDynamicNavigation(
  lang: Lang
): Promise<{ menu: MenuItem[] }> {
  const cmsNav = await getNavigation(lang)
  const rawMenu = Array.isArray(cmsNav?.menu)
    ? (cmsNav.menu as RawCmsMenuEntry[])
    : []

  const parsedMenu = rawMenu
    .map(mapCmsMenuEntry)
    .filter((item): item is MenuItem => item !== null)

  if (parsedMenu.length > 0) {
    return { menu: parsedMenu }
  }

  // 若当前语言未配置，尝试降级读取另一语言或内置兜底
  const fallbackLang: Lang = lang === "zh" ? "en" : "zh"
  const fallbackNav = await getNavigation(fallbackLang)
  const fallbackRaw = Array.isArray(fallbackNav?.menu)
    ? (fallbackNav.menu as RawCmsMenuEntry[])
    : []
  const fallbackParsed = fallbackRaw
    .map(mapCmsMenuEntry)
    .filter((item): item is MenuItem => item !== null)

  return {
    menu: fallbackParsed.length > 0 ? fallbackParsed : getFallbackNavigation(lang),
  }
}

function subItemToFooterLink(sub: SubMenuItem): FooterColumnLink {
  return {
    label: sub.label,
    url: sub.type === "custom_link" ? sub.url : "/",
  }
}

/**
 * 组装 4 列对称 Footer 数据（单一数据源：直接从 CMS navigation.json 派生）
 * 顺序：产品中心、服务能力、走进诚铭、帮助支持；隐私政策与服务条款保留在底部法律栏
 */
export async function getDynamicFooterData(lang: Lang): Promise<FooterData> {
  const isZh = lang === "zh"
  const [footerSettings, { menu }] = await Promise.all([
    getFooter(lang),
    getDynamicNavigation(lang),
  ])

  const dropdowns = menu.filter(
    (item): item is Extract<MenuItem, { type: "dropdown" }> =>
      item.type === "dropdown"
  )

  const productsMenu = dropdowns.find((d) => d.layout === "products-preview")
  const servicesMenu = dropdowns.find((d) => d.layout === "preview-grid")
  const companyMenu = dropdowns.find((d) => d.layout === "featured-banners")
  const helpMenu = dropdowns.find((d) => d.layout === "showcase-split")

  const columns: FooterColumn[] = []

  // 1. 产品中心列（上下分组：装订方式 + 热门品类）
  if (productsMenu) {
    const sections: FooterColumnSection[] = (productsMenu.groups ?? []).map(
      (group) => {
        const links: FooterColumnLink[] = group.items
          .slice(0, 5)
          .map(subItemToFooterLink)
        if (group.footer_link) {
          links.push({
            label: `${group.footer_link.label} →`,
            url: group.footer_link.url,
          })
        }
        return {
          subTitle: group.title,
          links,
        }
      }
    )

    columns.push({
      title: productsMenu.label,
      links: sections.flatMap((s) => s.links),
      sections: sections.length > 0 ? sections : undefined,
    })
  }

  // 2. 服务能力列
  if (servicesMenu) {
    const links: FooterColumnLink[] = servicesMenu.sub_menu.map(subItemToFooterLink)
    if (servicesMenu.overview_label) {
      links.push({
        label: `${servicesMenu.overview_label} →`,
        url: servicesMenu.base_path,
      })
    }
    columns.push({
      title: servicesMenu.label,
      links,
    })
  }

  // 3. 走进诚铭列（包含横幅入口 + 底部入口，自动去重）
  if (companyMenu) {
    const links: FooterColumnLink[] = companyMenu.sub_menu.map(subItemToFooterLink)
    const hasContact = links.some((l) => l.url === "/contact")
    if (!hasContact) {
      links.push({
        label: isZh ? "联系我们 / 申请打样 →" : "Contact & Get a Quote →",
        url: "/contact",
      })
    }
    columns.push({
      title: companyMenu.label,
      links,
    })
  }

  // 4. 帮助支持列
  if (helpMenu) {
    const links: FooterColumnLink[] = helpMenu.sub_menu.map(subItemToFooterLink)
    if (helpMenu.overview_label) {
      links.push({
        label: `${helpMenu.overview_label} →`,
        url: helpMenu.base_path,
      })
    }
    columns.push({
      title: isZh ? "帮助支持" : "Help & Support",
      links,
    })
  }

  return {
    ...footerSettings,
    columns,
  }
}
