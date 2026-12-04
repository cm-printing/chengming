import { getFooter, type Lang } from "./content"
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
} from "./nav"

/**
 * 解析本地实物图路径为带哈希静态 URL（遵循 AGENTS.md §3.2，杜绝裸露 @/assets）
 */
function assetImg(path: string): string {
  return resolveImageSrc(path) || "/placeholder.svg"
}

/**
 * 构建全站标准化的服务能力条目 (Services — navbar10 Layout A: 2×3 图标+简介 + 右侧 hover 偏移预览图)
 */
function getServiceItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "大批量教材印制" : "High-Volume Textbooks",
      description: isZh
        ? "高速轮转与八色平张协同，稳健交付百万册级教辅订单"
        : "High-speed offset production engineered for large academic print runs",
      icon: "book-open",
      image: assetImg("@/assets/media/softcover-book/text-book-0.jpg"),
      url: "/services/textbook-printing",
    },
    {
      type: "custom_link",
      label: isZh ? "高时效期刊印刷" : "Fast-Turnaround Periodicals",
      description: isZh
        ? "24 小时排程与全自动马天尼装订线，严守杂志发行周期"
        : "24/7 press scheduling & automated binding for strict issue deadlines",
      icon: "clock",
      image: assetImg("@/assets/media/saddle-stitching-book/1-1.jpg"),
      url: "/services/periodical-printing",
    },
    {
      type: "custom_link",
      label: isZh ? "出版物印刷" : "Commercial Publishing",
      description: isZh
        ? "面向全球出版社的精装/平装书刊一站式印制与出口履约"
        : "End-to-end book manufacturing for international publishing houses",
      icon: "printer",
      image: assetImg("@/assets/media/hardcover-book/101-books-0.jpg"),
      url: "/services/publication-printing",
    },
    {
      type: "custom_link",
      label: isZh ? "小批量定制服务" : "Short-Run Custom Printing",
      description: isZh
        ? "灵活起印量与快速打样验证，助力独立品牌与限量首发"
        : "Flexible MOQs and rapid physical proofing for boutique editions",
      icon: "sparkles",
      image: assetImg("@/assets/media/notebook/1-1.jpg"),
      url: "/services/short-run-custom",
    },
    {
      type: "custom_link",
      label: isZh ? "专业色彩管理" : "ISO Color Management",
      description: isZh
        ? "ISO 12647 标准闭环校准与专色潘通精准还原"
        : "ISO 12647 closed-loop calibration & Pantone spot color accuracy",
      icon: "palette",
      image: assetImg("@/assets/media/公司图片.jpg"),
      url: "/services/color-management",
    },
    {
      type: "custom_link",
      label: isZh ? "多样封面工艺" : "Cover Finishing & Craft",
      description: isZh
        ? "烫金、击凸、UV、布面/皮面与特种纸精裱高级触感"
        : "Foil stamping, embossing, spot UV, cloth & leather case binding",
      icon: "layers",
      image: assetImg(
        "@/assets/media/hardcover-book/custom-book-printing-services-full-color-hardcove-0.jpg"
      ),
      url: "/services/cover-finishing",
    },
  ]
}

/**
 * 构建产品装订方式条目 (Products Left 3 Cols — 7 大主流装订方式)
 */
function getProductBindingItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "精装书" : "Hardcover",
      description: isZh
        ? "硬壳护封与锁线内芯，高端画册典藏首选"
        : "Rigid board covers with Smyth-sewn signatures",
      icon: "book",
      image: assetImg("@/assets/media/hardcover-book/101-books-0.jpg"),
      url: "/products/category/hardcover-book",
    },
    {
      type: "custom_link",
      label: isZh ? "锁线胶装" : "Smyth Sewn",
      description: isZh
        ? "180° 平摊翻阅不易脱页，厚本图册耐用之选"
        : "Lay-flat sewn spine built for heavy frequent reading",
      icon: "book-open",
      image: assetImg(
        "@/assets/media/softcover-book/personalized-thick-paperback-book-references-book-0.jpg"
      ),
      url: "/products/category/smyth-sewn",
    },
    {
      type: "custom_link",
      label: isZh ? "无线胶装" : "Perfect Bound",
      description: isZh
        ? "PUR 环保强力热熔胶装订，平装书高性价比标准"
        : "Clean square spine with durable PUR adhesive",
      icon: "file-text",
      image: assetImg("@/assets/media/softcover-book/paperback-book-0.jpg"),
      url: "/products/category/perfect-bound",
    },
    {
      type: "custom_link",
      label: isZh ? "骑马钉" : "Saddle Stitch",
      description: isZh
        ? "轻薄画册、宣传册与期刊的高效装订方式"
        : "Crisp folded booklets for brochures & thin issues",
      icon: "bookmark",
      image: assetImg("@/assets/media/saddle-stitching-book/1-1.jpg"),
      url: "/products/category/saddle-stitch",
    },
    {
      type: "custom_link",
      label: isZh ? "YO 线圈装" : "Wire-O Binding",
      description: isZh
        ? "双金属线圈 360° 翻转，台历与高端手账优选"
        : "Twin-loop metal wire for 360° flat page turns",
      icon: "notebook-pen",
      image: assetImg("@/assets/media/notebook/1-1.jpg"),
      url: "/products/category/wire-o-binding",
    },
    {
      type: "custom_link",
      label: isZh ? "蛇仔线圈装" : "Spiral Coil",
      description: isZh
        ? "柔韧耐压塑料螺旋圈，适用于工具书与练习册"
        : "Flexible spiral coil ideal for workbooks & manuals",
      icon: "layers",
      image: assetImg("@/assets/media/notebook/3-1.jpg"),
      url: "/products/category/spiral-binding",
    },
    {
      type: "custom_link",
      label: isZh ? "车线装" : "Singer Sewn",
      description: isZh
        ? "彩色棉线书脊明线工艺，兼具极简设计与手作温度"
        : "Exposed thread spine stitch with editorial craft appeal",
      icon: "sparkles",
      image: assetImg("@/assets/media/saddle-stitching-book/1-2.jpg"),
      url: "/products/category/singer-sewn",
    },
  ]
}

/**
 * 构建高频书刊品类 / 应用场景条目 (Products Middle 5 Cols — 精选 10 个核心外贸爆品)
 */
function getProductApplicationItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "儿童绘本 / 图书" : "Children's Book",
      description: isZh
        ? "环保大豆油墨与圆角安全厚纸板工艺"
        : "Soy-ink safe colors & durable board book finishes",
      icon: "smile",
      image: assetImg("@/assets/media/hardcover-book/children-s-books-0.jpg"),
      url: "/products/application/childrens-book",
    },
    {
      type: "custom_link",
      label: isZh ? "圣经 / 典藏版" : "Bible & Special Edition",
      description: isZh
        ? "超薄字典纸、刷金边与真皮软面装帧"
        : "Ultra-thin bible paper, gilded edges & ribbon markers",
      icon: "book-marked",
      image: assetImg("@/assets/media/hardcover-book/dictionary_0.jpg"),
      url: "/products/application/bible-special-edition",
    },
    {
      type: "custom_link",
      label: isZh ? "艺术与摄影画册" : "Art & Photo Book",
      description: isZh
        ? "高网线细腻调频网与画廊级色彩还原"
        : "Gallery-grade fidelity on fine matte & art papers",
      icon: "image",
      image: assetImg("@/assets/media/hardcover-book/catalog-01_6.jpg"),
      url: "/products/application/art-photo-book",
    },
    {
      type: "custom_link",
      label: isZh ? "菜谱与生活书" : "Cookbook",
      description: isZh
        ? "高饱和食物色彩与耐脏覆膜可平摊装帧"
        : "Vibrant culinary color & wipe-clean lay-flat binding",
      icon: "utensils",
      image: assetImg("@/assets/media/hardcover-book/board-book-0.jpg"),
      url: "/products/application/cookbook",
    },
    {
      type: "custom_link",
      label: isZh ? "漫画与绘本集" : "Comic Book",
      description: isZh
        ? "高反差黑色实地与精准跨页拼版对位"
        : "Rich solid blacks & precision crossover spreads",
      icon: "layout-grid",
      image: assetImg(
        "@/assets/media/softcover-book/paperback-book-printing-0.jpg"
      ),
      url: "/products/application/comic-book",
    },
    {
      type: "custom_link",
      label: isZh ? "杂志与企业画册" : "Magazine & Catalog",
      description: isZh
        ? "大批量高时效周期刊物与产品型录印制"
        : "Fast-turnaround editorial magazines & lookbooks",
      icon: "newspaper",
      image: assetImg("@/assets/media/saddle-stitching-book/1-1.jpg"),
      url: "/products/application/magazine",
    },
    {
      type: "custom_link",
      label: isZh ? "笔记本与手账" : "Notebook",
      description: isZh
        ? "道林书写纸、压凹 Logo 与定制绑带书签"
        : "Fountain-pen friendly paper with custom debossing",
      icon: "notebook-pen",
      image: assetImg("@/assets/media/notebook/1-1.jpg"),
      url: "/products/application/notebook",
    },
    {
      type: "custom_link",
      label: isZh ? "台历与挂历" : "Calendar",
      description: isZh
        ? "加厚灰板底座与金属线圈企业礼品定制"
        : "Sturdy stand boards & precision wire-O calendars",
      icon: "calendar",
      image: assetImg("@/assets/media/notebook/3-1.jpg"),
      url: "/products/application/calendar",
    },
    {
      type: "custom_link",
      label: isZh ? "宣传单与菜单" : "Flyer & Menu",
      description: isZh
        ? "折页彩单、防水材质与精致商业菜单"
        : "Custom folds, waterproof finishes & commercial menus",
      icon: "file-spreadsheet",
      image: assetImg("@/assets/media/softcover-book/school-book-0.jpg"),
      url: "/products/application/flyer-and-menu",
    },
    {
      type: "custom_link",
      label: isZh ? "布面 / 皮面精装" : "Linen & Leather Book",
      description: isZh
        ? "进口装帧布与 PU/真皮材质烫印典藏书"
        : "Woven bookcloth & leatherette covers with foil",
      icon: "award",
      image: assetImg(
        "@/assets/media/hardcover-book/custom-book-printing-services-full-color-hardcove-0.jpg"
      ),
      url: "/products/application/linen-leather-book",
    },
  ]
}

/**
 * 构建帮助中心条目 (Help — navbar10 Layout C: 左 2 组指南列 + 右侧居中图文展示卡)
 */
function getHelpItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "不同工艺与装订区别" : "Craft & Binding Guide",
      description: isZh
        ? "锁线、PUR 胶装、精装与骑马钉的成本与耐翻度对比"
        : "Compare Smyth-sewn, PUR, hardcover & saddle stitch durability",
      icon: "layers",
      url: "/help/craft-differences",
    },
    {
      type: "custom_link",
      label: isZh ? "印前制版与文件规范" : "Prepress & File Setup",
      description: isZh
        ? "出血位、CMYK 色彩配置、书脊厚度计算与 PDF 导出"
        : "Bleed margins, CMYK profiles, spine math & print-ready PDFs",
      icon: "file-check",
      url: "/help/prepress-guidelines",
    },
    {
      type: "custom_link",
      label: isZh ? "印刷常见问题 (FAQ)" : "Printing FAQ",
      description: isZh
        ? "起订量、打样周期、大货交期与色彩允差一站解答"
        : "Answers on MOQs, proofing timelines, lead times & tolerances",
      icon: "help-circle",
      url: "/help/faq",
    },
    {
      type: "custom_link",
      label: isZh ? "包装方式与防损标准" : "Packaging Standards",
      description: isZh
        ? "热收缩膜、出口五层瓦楞箱与护角打托防潮标准"
        : "Shrink-wrap, export cartons, corner guards & palletization",
      icon: "package",
      url: "/help/packaging-methods",
    },
    {
      type: "custom_link",
      label: isZh ? "交货方式与国际物流" : "Shipping & Delivery",
      description: isZh
        ? "EXW / FOB / DDP 门到门海运空运与全球清关协作"
        : "EXW, FOB & DDP ocean/air freight delivery worldwide",
      icon: "truck",
      url: "/help/delivery-methods",
    },
  ]
}

/**
 * 构建企业实景与工厂背书条目 (Company — navbar10 Layout B: 顶部 2 张全幅大图横幅 + 底部 4 列入口)
 */
function getCompanyItems(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "关于诚铭印刷" : "About Us",
      description: isZh
        ? "扎根佛山顺德的高端书刊与包装出口源头工厂"
        : "Direct book & packaging pressroom based in Shunde, Foshan",
      icon: "building-2",
      url: "/about-us",
    },
    {
      type: "custom_link",
      label: isZh ? "车间机器列表" : "Machinery & Equipment",
      description: isZh
        ? "德国海德堡八色胶印机与瑞士马天尼全自动装订线"
        : "Heidelberg 8-color presses & Muller Martini binding lines",
      icon: "cpu",
      url: "/machines",
    },
    {
      type: "custom_link",
      label: isZh ? "车间 VR 实景漫游" : "Factory VR Tour",
      description: isZh
        ? "360° 在线云探厂，实景查看印前、印刷与装订车间"
        : "Walk through our pressroom and bindery in interactive 360°",
      icon: "view",
      url: "/factory-vr",
    },
    {
      type: "custom_link",
      label: isZh ? "公司新闻" : "Company News",
      description: isZh
        ? "了解诚铭最新产线升级、国际书展参展与企业动态"
        : "Latest pressroom upgrades, book fair appearances & company updates",
      icon: "newspaper",
      url: "/news",
    },
  ]
}

/**
 * 构建 Company 下拉顶部 2 张 navbar10 招牌全幅大图横幅卡
 */
function getCompanyFeaturedCards(lang: Lang): FeaturedNavCard[] {
  const isZh = lang === "zh"
  return [
    {
      label: isZh ? "关于诚铭印刷" : "About Chengming",
      description: isZh
        ? "二十余年高端书刊出版印制积淀，服务全球出版与品牌客户"
        : "Over two decades of export-grade book manufacturing excellence",
      icon: "building-2",
      image: assetImg("@/assets/media/公司图片.jpg"),
      url: "/about-us",
    },
    {
      label: isZh ? "车间 VR 实景漫游" : "Factory VR Tour",
      description: isZh
        ? "身临其境参观海德堡印刷车间与全自动精装装订产线"
        : "Explore our Heidelberg pressroom & automated bindery in 360°",
      icon: "view",
      image: assetImg("@/assets/media/hardcover-book/101-books-0.jpg"),
      url: "/factory-vr",
    },
  ]
}

/**
 * 构建 Company 底部 4 列横排入口（复刻 navbar10 Solutions 底部 4 列条）
 */
function getCompanyBottomStrip(lang: Lang): SubMenuItem[] {
  const isZh = lang === "zh"
  return [
    {
      type: "custom_link",
      label: isZh ? "车间机器列表" : "Machinery & Equipment",
      description: isZh
        ? "查看海德堡八色机、CTP 制版与马天尼骑订/精装线完整机台清单"
        : "Inspect our Heidelberg presses, CTP prepress & Muller Martini lines",
      url: "/machines",
    },
    {
      type: "custom_link",
      label: isZh ? "公司新闻" : "Company News",
      description: isZh
        ? "追踪诚铭工厂产线扩容、国际书展参展与行业合作最新动态"
        : "Follow pressroom expansions, global book fairs & company milestones",
      url: "/news",
    },
    {
      type: "custom_link",
      label: isZh ? "ISO 色彩与品质认证" : "ISO Color & Quality",
      description: isZh
        ? "全流程 ISO 12647 色彩标准管控与 FSC 环保纸张供应链资质"
        : "ISO 12647 color compliance and FSC-certified sustainable papers",
      url: "/services/color-management",
    },
    {
      type: "custom_link",
      label: isZh ? "申请免费打样 / 验厂" : "Sample & Factory Audit",
      description: isZh
        ? "提交印制参数获取精准报价，或预约视频/实地验厂考察"
        : "Request physical samples, custom quotes, or schedule a plant audit",
      url: "/contact",
    },
  ]
}

/**
 * 构建 Header 顶栏导航树 (5 大核心结构 + navbar10 差异化全宽二级面板元数据)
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

  const helpGroups: SubMenuGroup[] = [
    {
      title: isZh ? "工艺与印前" : "Craft & Prepress",
      accent: "primary",
      items: helpItems.slice(0, 3),
    },
    {
      title: isZh ? "包装与交付" : "Packaging & Delivery",
      accent: "amber",
      items: helpItems.slice(3),
    },
  ]

  const helpShowcaseCard: ShowcaseNavCard = {
    title: isZh ? "探索印刷知识与帮助中心" : "Explore Printing Knowledge Base",
    subtitle: isZh
      ? "工艺对比、文件规范、出口包装与国际物流全指南"
      : "Binding guides, prepress specs, packaging & global shipping",
    url: "/help",
    image: assetImg("@/assets/media/hardcover-book/catalog-01_6.jpg"),
  }

  const companyBottomStrip = getCompanyBottomStrip(lang)

  const menu: MenuItem[] = [
    {
      type: "dropdown",
      label: isZh ? "服务能力" : "Services",
      base_path: "/services",
      overview_label: isZh ? "了解全部印刷服务" : "All Printing Services",
      layout: "preview-grid",
      sub_menu: serviceItems,
    },
    {
      type: "dropdown",
      label: isZh ? "产品中心" : "Products",
      base_path: "/products",
      overview_label: isZh ? "浏览全系产品目录" : "All Products",
      layout: "products-preview",
      sub_menu: [...bindingItems, ...applicationItems],
      groups: productGroups,
    },
    {
      type: "dropdown",
      label: isZh ? "帮助中心" : "Help",
      base_path: "/help",
      overview_label: isZh ? "进入印刷知识与帮助中心" : "Browse Help Center",
      layout: "showcase-split",
      sub_menu: helpItems,
      groups: helpGroups,
      showcase_card: helpShowcaseCard,
    },
    {
      type: "dropdown",
      label: isZh ? "走进诚铭" : "Company",
      base_path: "/about-us",
      overview_label: isZh ? "了解诚铭现代化工厂" : "About Chengming",
      layout: "featured-banners",
      sub_menu: companyItems,
      featured_cards: getCompanyFeaturedCards(lang),
      bottom_strip: companyBottomStrip,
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
