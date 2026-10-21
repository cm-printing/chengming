import {
  getProductCategories,
  getProductProjects,
  getMachineCategories,
  getArticleCategories,
  getPages,
  getFooter,
  parseEntryId,
  type Lang,
} from "./content"
import type {
  MenuItem,
  SubMenuItem,
  FooterData,
  FooterColumn,
  FooterColumnLink,
} from "./nav"

/**
 * 提取页面用于导航菜单的简洁标签
 */
function getPageNavLabel(rawTitle: string, slug: string, lang: Lang): string {
  if (slug === "about-us") {
    return lang === "zh" ? "关于我们" : "About Us"
  }
  if (slug === "contact") {
    return lang === "zh" ? "联系我们" : "Contact Us"
  }
  const clean = rawTitle.split(/[\·\-|]/)[0].trim()
  return clean || rawTitle || slug
}

/**
 * 从 Astro 5 内容集合体系中动态读取并构建 Header 导航树
 * 彻底摆脱静态 JSON 导航配置，保证前台与 CMS 内容完全实时同步
 */
export async function getDynamicNavigation(
  lang: Lang
): Promise<{ menu: MenuItem[] }> {
  const [
    prodCategories,
    prodProjects,
    machCategories,
    artCategories,
    pages,
  ] = await Promise.all([
    getProductCategories(lang),
    getProductProjects(lang),
    getMachineCategories(lang),
    getArticleCategories(lang),
    getPages(lang),
  ])

  // 1. 产品体系 (产品分类 + 案例项目)
  const productSubMenu: SubMenuItem[] = [
    ...prodCategories.map((cat) => ({
      type: "category_link" as const,
      label: cat.data.title,
      slug: parseEntryId(cat.id).slug,
    })),
    ...prodProjects.map((proj) => ({
      type: "project_link" as const,
      label: proj.data.title,
      slug: parseEntryId(proj.id).slug,
    })),
  ]

  // 2. 机器体系 (设备分类)
  const machineSubMenu: SubMenuItem[] = machCategories.map((cat) => ({
    type: "machine_category_link" as const,
    label: cat.data.title,
    slug: parseEntryId(cat.id).slug,
  }))

  // 3. 文章体系 (专栏分类)
  const articleSubMenu: SubMenuItem[] = artCategories.map((cat) => ({
    type: "article_category_link" as const,
    label: cat.data.title,
    slug: parseEntryId(cat.id).slug,
  }))

  // 4. 公司体系 (基础单页，过滤 home)
  const companyPages = pages.filter(
    (page) => parseEntryId(page.id).slug !== "home"
  )
  companyPages.sort((a, b) => {
    const slugA = parseEntryId(a.id).slug
    const slugB = parseEntryId(b.id).slug
    if (slugA === "about-us") return -1
    if (slugB === "about-us") return 1
    if (slugA === "contact") return -1
    if (slugB === "contact") return 1
    return a.data.title.localeCompare(b.data.title)
  })

  const companySubMenu: SubMenuItem[] = companyPages.map((page) => {
    const slug = parseEntryId(page.id).slug
    const label = getPageNavLabel(page.data.title, slug, lang)
    return {
      type: "custom_link" as const,
      label,
      url: `/${slug}`,
    }
  })

  const menu: MenuItem[] = [
    {
      type: "dropdown",
      label: lang === "zh" ? "产品体系" : "Products",
      base_path: "/products",
      overview_label: lang === "zh" ? "浏览全系产品" : "All Products",
      sub_menu: productSubMenu,
    },
    {
      type: "dropdown",
      label: lang === "zh" ? "机器设备" : "Machinery",
      base_path: "/machines",
      overview_label: lang === "zh" ? "车间机台总览" : "All Machines",
      sub_menu: machineSubMenu,
    },
    {
      type: "dropdown",
      label: lang === "zh" ? "技术专栏" : "Insights",
      base_path: "/insight",
      overview_label: lang === "zh" ? "阅读全部专栏" : "All Articles",
      sub_menu: articleSubMenu,
    },
    {
      type: "dropdown",
      label: lang === "zh" ? "走进诚铭" : "Company",
      base_path: "/about-us",
      overview_label: lang === "zh" ? "了解诚铭工厂" : "About Chengming",
      sub_menu: companySubMenu,
    },
  ]

  return { menu }
}

/**
 * 动态组装 Footer 数据（合并基础配置与动态生成的 4 大体系多栏导航）
 */
export async function getDynamicFooterData(lang: Lang): Promise<FooterData> {
  const footerSettings = await getFooter(lang)
  const [
    prodCategories,
    prodProjects,
    machCategories,
    artCategories,
    pages,
  ] = await Promise.all([
    getProductCategories(lang),
    getProductProjects(lang),
    getMachineCategories(lang),
    getArticleCategories(lang),
    getPages(lang),
  ])

  // 1. 产品体系列
  const productLinks: FooterColumnLink[] = [
    ...prodCategories.map((c) => ({
      label: c.data.title,
      url: `/products/category/${parseEntryId(c.id).slug}`,
    })),
    ...prodProjects.slice(0, 3).map((p) => ({
      label: p.data.title,
      url: `/products/project/${parseEntryId(p.id).slug}`,
    })),
    {
      label: lang === "zh" ? "浏览全部产品 →" : "All Products →",
      url: "/products",
    },
  ]

  // 2. 生产设备列
  const machineLinks: FooterColumnLink[] = [
    ...machCategories.map((c) => ({
      label: c.data.title,
      url: `/machines/category/${parseEntryId(c.id).slug}`,
    })),
    {
      label: lang === "zh" ? "车间机台总览 →" : "All Machines →",
      url: "/machines",
    },
  ]

  // 3. 技术专栏列
  const articleLinks: FooterColumnLink[] = [
    ...artCategories.map((c) => ({
      label: c.data.title,
      url: `/insight/category/${parseEntryId(c.id).slug}`,
    })),
    {
      label: lang === "zh" ? "阅读全部专栏 →" : "All Articles →",
      url: "/insight",
    },
  ]

  // 4. 走进诚铭列 (单页文章 + 询价打样入口)
  const companyPages = pages.filter(
    (p) => parseEntryId(p.id).slug !== "home"
  )
  companyPages.sort((a, b) => {
    const slugA = parseEntryId(a.id).slug
    const slugB = parseEntryId(b.id).slug
    if (slugA === "about-us") return -1
    if (slugB === "about-us") return 1
    if (slugA === "contact") return -1
    if (slugB === "contact") return 1
    return a.data.title.localeCompare(b.data.title)
  })

  const companyLinks: FooterColumnLink[] = [
    ...companyPages.map((page) => {
      const slug = parseEntryId(page.id).slug
      const label = getPageNavLabel(page.data.title, slug, lang)
      return {
        label,
        url: `/${slug}`,
      }
    }),
    {
      label: lang === "zh" ? "申请打样 / 询价 →" : "Get a Quote →",
      url: "/contact",
    },
  ]

  const columns: FooterColumn[] = [
    {
      title: lang === "zh" ? "产品体系" : "Products",
      links: productLinks,
    },
    {
      title: lang === "zh" ? "生产设备" : "Machinery",
      links: machineLinks,
    },
    {
      title: lang === "zh" ? "技术专栏" : "Insights",
      links: articleLinks,
    },
    {
      title: lang === "zh" ? "走进诚铭" : "Company",
      links: companyLinks,
    },
  ]

  return {
    ...footerSettings,
    columns,
  }
}
