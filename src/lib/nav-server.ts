import { getFooter, type Lang } from "./content"
import type {
  MenuItem,
  SubMenuItem,
  SubMenuGroup,
  FooterData,
  FooterColumn,
  FooterColumnLink,
} from "./nav"

/**
 * 构建全站标准化的服务能力条目 (Services — 聚焦工厂生产能力与行业解决方案，不与装订重复)
 */
function getServiceItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "大批量教材印制" : "High-Volume Textbooks",
      url: "/services/textbook-printing",
    },
    {
      type: "custom_link",
      label: isZh ? "高时效期刊印刷" : "Fast-Turnaround Periodicals",
      url: "/services/periodical-printing",
    },
    {
      type: "custom_link",
      label: isZh ? "出版物印刷" : "Commercial Publishing",
      url: "/services/publication-printing",
    },
    {
      type: "custom_link",
      label: isZh ? "小批量定制服务" : "Short-Run Custom Printing",
      url: "/services/short-run-custom",
    },
    {
      type: "custom_link",
      label: isZh ? "专业色彩管理" : "ISO Color Management",
      url: "/services/color-management",
    },
    {
      type: "custom_link",
      label: isZh ? "多样封面工艺" : "Cover Finishing & Craft",
      url: "/services/cover-finishing",
    },
  ]
}

/**
 * 构建产品装订方式条目 (Products Left Column — 7 大主流装订方式)
 */
function getProductBindingItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "精装书" : "Hardcover",
      url: "/products/category/hardcover-book",
    },
    {
      type: "custom_link",
      label: isZh ? "锁线胶装" : "Smyth Sewn",
      url: "/products/category/smyth-sewn",
    },
    {
      type: "custom_link",
      label: isZh ? "无线胶装" : "Perfect Bound",
      url: "/products/category/perfect-bound",
    },
    {
      type: "custom_link",
      label: isZh ? "骑马钉" : "Saddle Stitch",
      url: "/products/category/saddle-stitch",
    },
    {
      type: "custom_link",
      label: isZh ? "YO 线圈装" : "Wire-O Binding",
      url: "/products/category/wire-o-binding",
    },
    {
      type: "custom_link",
      label: isZh ? "蛇仔线圈装" : "Spiral Coil",
      url: "/products/category/spiral-binding",
    },
    {
      type: "custom_link",
      label: isZh ? "车线装" : "Singer Sewn",
      url: "/products/category/singer-sewn",
    },
  ]
}

/**
 * 构建高频书刊品类 / 应用场景条目 (Products Right Column — 精选 10 个核心外贸爆品)
 */
function getProductApplicationItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "儿童绘本 / 图书" : "Children's Book",
      url: "/products/application/childrens-book",
    },
    {
      type: "custom_link",
      label: isZh ? "圣经 / 典藏版" : "Bible & Special Edition",
      url: "/products/application/bible-special-edition",
    },
    {
      type: "custom_link",
      label: isZh ? "艺术与摄影画册" : "Art & Photo Book",
      url: "/products/application/art-photo-book",
    },
    {
      type: "custom_link",
      label: isZh ? "菜谱与生活书" : "Cookbook",
      url: "/products/application/cookbook",
    },
    {
      type: "custom_link",
      label: isZh ? "漫画与绘本集" : "Comic Book",
      url: "/products/application/comic-book",
    },
    {
      type: "custom_link",
      label: isZh ? "杂志与企业画册" : "Magazine & Catalog",
      url: "/products/application/magazine",
    },
    {
      type: "custom_link",
      label: isZh ? "笔记本与手账" : "Notebook",
      url: "/products/application/notebook",
    },
    {
      type: "custom_link",
      label: isZh ? "台历与挂历" : "Calendar",
      url: "/products/application/calendar",
    },
    {
      type: "custom_link",
      label: isZh ? "宣传单与菜单" : "Flyer & Menu",
      url: "/products/application/flyer-and-menu",
    },
    {
      type: "custom_link",
      label: isZh ? "布面 / 皮面精装" : "Linen & Leather Book",
      url: "/products/application/linen-leather-book",
    },
  ]
}

/**
 * 构建帮助中心条目 (Help — 全面承接原 Insight 工艺/包装/交货/印前知识库)
 */
function getHelpItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "不同工艺与装订区别" : "Craft & Binding Guide",
      url: "/help/craft-differences",
    },
    {
      type: "custom_link",
      label: isZh ? "包装方式与防损标准" : "Packaging Standards",
      url: "/help/packaging-methods",
    },
    {
      type: "custom_link",
      label: isZh ? "交货方式与国际物流" : "Shipping & Delivery",
      url: "/help/delivery-methods",
    },
    {
      type: "custom_link",
      label: isZh ? "印前制版与文件规范" : "Prepress & File Setup",
      url: "/help/prepress-guidelines",
    },
    {
      type: "custom_link",
      label: isZh ? "印刷常见问题 (FAQ)" : "Printing FAQ",
      url: "/help/faq",
    },
  ]
}

/**
 * 构建企业实景与工厂背书条目 (Company — 隐私政策与服务条款仅保留在 Footer)
 */
function getCompanyItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "关于诚铭印刷" : "About Us",
      url: "/about-us",
    },
    {
      type: "custom_link",
      label: isZh ? "车间机器列表" : "Machinery & Equipment",
      url: "/machines",
    },
    {
      type: "custom_link",
      label: isZh ? "车间 VR 实景漫游" : "Factory VR Tour",
      url: "/factory-vr",
    },
  ]
}

/**
 * 构建 Header 顶栏导航树 (5 大核心结构：Services▼ / Products▼ / Help▼ / Company▼ / Contact Us)
 * - 移除原 Insight 入口（全部整合至 Help）
 * - 隐私政策与服务条款不占顶栏位，统一留置 Footer 底部法律条
 */
export async function getDynamicNavigation(
  lang: Lang
): Promise<{ menu: MenuItem[] }> {
  const isZh = lang === "zh"
  const serviceItems = getServiceItems(lang)
  const bindingItems = getProductBindingItems(lang)
  const applicationItems = getProductApplicationItems(lang)
  const helpItems = getHelpItems(lang)
  const companyItems = getCompanyItems(lang)

  const productGroups: SubMenuGroup[] = [
    {
      title: isZh ? "按装订方式" : "By Binding Style",
      accent: "primary",
      items: bindingItems,
      footer_link: {
        label: isZh ? "查看全部装订工艺" : "All Binding Styles",
        url: "/products/category",
      },
    },
    {
      title: isZh ? "按书刊品类 / 场景" : "By Application",
      accent: "amber",
      items: applicationItems,
      footer_link: {
        label: isZh ? "浏览全系产品目录" : "Explore All Products",
        url: "/products",
      },
    },
  ]

  const menu: MenuItem[] = [
    {
      type: "dropdown",
      label: isZh ? "服务能力" : "Services",
      base_path: "/services",
      overview_label: isZh ? "了解全部印刷服务" : "All Printing Services",
      sub_menu: serviceItems,
    },
    {
      type: "dropdown",
      label: isZh ? "产品中心" : "Products",
      base_path: "/products",
      overview_label: isZh ? "浏览全系产品目录" : "All Products",
      sub_menu: [...bindingItems, ...applicationItems],
      groups: productGroups,
    },
    {
      type: "dropdown",
      label: isZh ? "帮助中心" : "Help",
      base_path: "/help",
      overview_label: isZh ? "进入印刷知识与帮助中心" : "Browse Help Center",
      sub_menu: helpItems,
    },
    {
      type: "dropdown",
      label: isZh ? "走进诚铭" : "Company",
      base_path: "/about-us",
      overview_label: isZh ? "了解诚铭现代化工厂" : "About Chengming",
      sub_menu: companyItems,
    },
    {
      type: "single_link",
      label: isZh ? "联系我们" : "Contact Us",
      url: "/contact",
    },
  ]

  return { menu }
}

/**
 * 组装 4 列对称 Footer 数据（同步移除 Insight 列：产品中心、服务能力、走进诚铭、帮助支持）
 * 隐私政策与服务条款保留在 Footer 底部版权法律栏
 */
export async function getDynamicFooterData(lang: Lang): Promise<FooterData> {
  const isZh = lang === "zh"
  const footerSettings = await getFooter(lang)

  const toFooterLinks = (items: SubMenuItem[]): FooterColumnLink[] =>
    items.map((item) => ({
      label: item.label,
      url: item.type === "custom_link" ? item.url : "/",
    }))

  const bindingLinks: FooterColumnLink[] = [
    ...toFooterLinks(getProductBindingItems(lang).slice(0, 5)),
    {
      label: isZh ? "全部装订方式 →" : "All Bindings →",
      url: "/products/category",
    },
  ]

  const applicationLinks: FooterColumnLink[] = [
    ...toFooterLinks(getProductApplicationItems(lang).slice(0, 5)),
    {
      label: isZh ? "全系产品目录 →" : "All Products →",
      url: "/products",
    },
  ]

  const serviceLinks: FooterColumnLink[] = [
    ...toFooterLinks(getServiceItems(lang)),
    {
      label: isZh ? "全部服务能力 →" : "All Services →",
      url: "/services",
    },
  ]

  const companyLinks: FooterColumnLink[] = [
    ...toFooterLinks(getCompanyItems(lang)),
    {
      label: isZh ? "联系我们 / 申请打样 →" : "Contact & Get a Quote →",
      url: "/contact",
    },
  ]

  const helpLinks: FooterColumnLink[] = [
    ...toFooterLinks(getHelpItems(lang)),
    {
      label: isZh ? "帮助中心总览 →" : "All Help Guides →",
      url: "/help",
    },
  ]

  const columns: FooterColumn[] = [
    {
      title: isZh ? "产品中心" : "Products",
      links: [...bindingLinks, ...applicationLinks],
      sections: [
        {
          subTitle: isZh ? "装订方式" : "By Binding",
          links: bindingLinks,
        },
        {
          subTitle: isZh ? "热门品类" : "Popular Formats",
          links: applicationLinks,
        },
      ],
    },
    {
      title: isZh ? "服务能力" : "Services",
      links: serviceLinks,
    },
    {
      title: isZh ? "走进诚铭" : "Company",
      links: companyLinks,
    },
    {
      title: isZh ? "帮助支持" : "Help & Support",
      links: helpLinks,
    },
  ]

  return {
    ...footerSettings,
    columns,
  }
}
