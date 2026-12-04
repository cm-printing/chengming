export type SubMenuItem =
  | {
      type:
        | "category_link"
        | "machine_category_link"
        | "article_category_link"
        | "help_category_link"
      label: string
      slug: string
      description?: string
      icon?: string
      image?: string
    }
  | {
      type: "project_link"
      label: string
      slug: string
      description?: string
      icon?: string
      image?: string
    }
  | {
      type: "custom_link"
      label: string
      url: string
      description?: string
      icon?: string
      image?: string
    }

export interface SubMenuGroup {
  title: string
  accent?: "primary" | "amber"
  items: SubMenuItem[]
  footer_link?: {
    label: string
    url: string
  }
}

export interface FeaturedNavCard {
  label: string
  description: string
  url: string
  icon?: string
  image?: string
}

export interface ShowcaseNavCard {
  title: string
  subtitle?: string
  url: string
  image?: string
}

export type DropdownLayoutVariant =
  | "preview-grid"
  | "products-preview"
  | "showcase-split"
  | "featured-banners"

export type MenuItem =
  | { type: "single_link"; label: string; url: string }
  | {
      type: "dropdown"
      label: string
      base_path: string
      overview_label?: string
      layout?: DropdownLayoutVariant
      sub_menu: SubMenuItem[]
      groups?: SubMenuGroup[]
      featured_cards?: FeaturedNavCard[]
      bottom_strip?: SubMenuItem[]
      showcase_card?: ShowcaseNavCard
    }

export interface FooterColumnLink {
  label: string
  url: string
}

export interface FooterColumnSection {
  subTitle?: string
  links: FooterColumnLink[]
}

export interface FooterColumn {
  title: string
  links?: FooterColumnLink[]
  sections?: FooterColumnSection[]
}

export interface FooterSocial {
  platform: string
  url: string
}

export interface FooterData {
  slogan?: string
  company_intro?: string
  columns?: FooterColumn[]
  email?: string
  phone?: string
  business_hours?: string
  address?: string
  certifications?: string[]
  socials?: FooterSocial[]
  copyright?: string
  privacy_url?: string
  terms_url?: string
}

/**
 * 智能解析并拼接导航子项的完整相对 URL (客户端/服务端通用纯函数)
 * - category_link / machine_category_link / article_category_link: {base_path}/category/{slug}
 * - project_link: {base_path}/project/{slug}
 * - custom_link: 绝对/外部路径原样返回，相对路径基于 base_path 拼接
 */
export function resolveNavUrl(
  subItem: SubMenuItem,
  basePath: string = ""
): string {
  const cleanBase = basePath.replace(/\/+$/, "")
  if (
    subItem.type === "category_link" ||
    subItem.type === "machine_category_link" ||
    subItem.type === "article_category_link"
  ) {
    const cleanSlug = subItem.slug.replace(/^\/+/, "")
    return `${cleanBase}/category/${cleanSlug}`
  }
  if (subItem.type === "help_category_link") {
    const cleanSlug = subItem.slug.replace(/^\/+/, "")
    return `${cleanBase}?category=${cleanSlug}`
  }
  if (subItem.type === "project_link") {
    const cleanSlug = subItem.slug.replace(/^\/+/, "")
    return `${cleanBase}/project/${cleanSlug}`
  }
  if (subItem.type === "custom_link") {
    if (
      subItem.url.startsWith("/") ||
      subItem.url.startsWith("http") ||
      subItem.url.startsWith("#")
    ) {
      return subItem.url
    }
    return `${cleanBase}/${subItem.url.replace(/^\/+/, "")}`
  }
  return cleanBase
}

/**
 * 格式化多语言路径：
 * - 默认中文 (zh): 采用根路由无前缀规范，如 "/"、"/products"、"/insight/abc"
 * - 英文 (en): 带 "/en" 前缀，如 "/en"、"/en/products"、"/en/insight/abc"
 */
export function formatLocalizedUrl(
  lang: "zh" | "en" | string | undefined,
  path: string = ""
): string {
  if (
    !path ||
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("#") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:")
  ) {
    return path || "/"
  }

  // 规范化 path，统一以 "/" 开头
  let cleanPath = path.startsWith("/") ? path : `/${path}`

  // 去除可能已有的前导 /zh 或 /en 前缀
  cleanPath = cleanPath.replace(/^\/(?:zh|en)(?=\/|$)/, "")
  if (!cleanPath.startsWith("/")) {
    cleanPath = `/${cleanPath}`
  }

  // 如果最终为空或双斜杠，归一化为 "/"
  if (!cleanPath || cleanPath === "//") {
    cleanPath = "/"
  }

  if (lang === "en") {
    return cleanPath === "/" ? "/en" : `/en${cleanPath}`
  }

  return cleanPath
}

