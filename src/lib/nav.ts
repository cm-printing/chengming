export type SubMenuItem =
  | {
      type:
        | "category_link"
        | "machine_category_link"
        | "article_category_link"
        | "help_category_link"
      label: string
      slug: string
    }
  | { type: "project_link"; label: string; slug: string }
  | { type: "custom_link"; label: string; url: string }

export type MenuItem =
  | { type: "single_link"; label: string; url: string }
  | {
      type: "dropdown"
      label: string
      base_path: string
      overview_label?: string
      sub_menu: SubMenuItem[]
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
