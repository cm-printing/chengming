import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { fakerEN_US } from "@faker-js/faker"
import { stringify } from "yaml"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, "..")
const CONTENT_DIR = path.join(ROOT_DIR, "src", "content")

// 辅助函数：确保目录存在
async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true })
}

// 辅助函数：清理旧的 Markdown 文件，防止遗留旧 schema 数据
async function cleanMarkdownDir(dirPath) {
  await ensureDir(dirPath)
  const entries = await fs.readdir(dirPath)
  for (const file of entries) {
    if (file.endsWith(".md")) {
      await fs.unlink(path.join(dirPath, file))
    }
  }
}

// 辅助函数：写入带 frontmatter 的 Markdown 文件
async function writeMarkdown(filePath, frontmatter, body) {
  const yamlContent = stringify(frontmatter, { lineWidth: 0 })
  const content = `---\n${yamlContent}---\n\n${body.trim()}\n`
  await fs.writeFile(filePath, content, "utf-8")
}

// 辅助函数：写入 JSON 文件
async function writeJson(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2) + "\n", "utf-8")
}

// 0. 全局设置定义 (Global Settings: site_info, navigation, footer)
const siteInfoData = {
  zh: {
    site_name: "佛山市诚铭印刷有限公司",
    legal_name: "佛山市诚铭印刷有限公司",
    site_url: "https://www.chengmingprint.com",
    title_template: "| 诚铭印刷 (Chengming Printing)",
    seo_title: "诚铭印刷 - 高端精装画册与包装定制源头工厂",
    seo_description: "佛山市诚铭印刷有限公司专注高品质精装画册、无线胶装画册、高端包装礼盒与商务印刷定制，配备德国海德堡八色胶印机与瑞士马天尼全自动装订线，ISO 12647 色彩标准认证。",
    logo: {
      image: "https://picsum.photos/seed/cm-logo/300/80.webp",
      alt: "佛山市诚铭印刷有限公司 LOGO",
    },
    seo_image: {
      image: "https://picsum.photos/seed/cm-og-cover/1200/630.webp",
      alt: "佛山市诚铭印刷有限公司 - 现代化数智印刷车间",
    },
    webmaster_verify: {
      google: "google-site-verification=SAMPLE_GSC_TOKEN_CHENGMING",
      bing: "SAMPLE_BING_VERIFICATION_TOKEN",
      baidu: "SAMPLE_BAIDU_TOKEN_CHENGMING",
    },
  },
  en: {
    site_name: "Chengming Printing Co., Ltd.",
    legal_name: "Foshan Chengming Printing Co., Ltd.",
    site_url: "https://www.chengmingprint.com",
    title_template: "| Chengming Printing",
    seo_title: "Chengming Printing | High-End Hardcover Books & Packaging Manufacturing",
    seo_description: "Foshan Chengming Printing specializes in high-fidelity hardcover books, perfect-bound catalogs, luxury rigid packaging boxes and global commercial printing. Equipped with Heidelberg 8-color presses and Muller Martini automated binding lines.",
    logo: {
      image: "https://picsum.photos/seed/cm-logo/300/80.webp",
      alt: "Chengming Printing Co., Ltd. Logo",
    },
    seo_image: {
      image: "https://picsum.photos/seed/cm-og-cover/1200/630.webp",
      alt: "Foshan Chengming Printing Co., Ltd. - Smart Pressroom Facility",
    },
    webmaster_verify: {
      google: "google-site-verification=SAMPLE_GSC_TOKEN_CHENGMING",
      bing: "SAMPLE_BING_VERIFICATION_TOKEN",
      baidu: "SAMPLE_BAIDU_TOKEN_CHENGMING",
    },
  },
}

const navigationData = {
  zh: { menu: [] },
  en: { menu: [] },
}

const footerData = {
  zh: {
    slogan: "精工智印 · 毫厘质感 · 全球交付",
    company_intro: "佛山市诚铭印刷有限公司 20 余年专注高品质画册、精装书籍、精品包装礼盒与商务印刷品制造。拥有德国海德堡对开八色胶印机、瑞士马天尼全自动胶装线与无尘数智化车间，严格遵循 ISO 12647-2 色彩标准与 FSC 环保认证，致力于为全球品牌提供卓越的印制体验与稳定交付。",
    email: "contact@chengmingprint.com",
    phone: "+86 (757) 8888-6666",
    business_hours: "周一至周六 08:30 - 18:00 (GMT+8)",
    address: "广东省佛山市南海区诚铭现代印刷工业园 1-3 号厂区",
    socials: [
      { platform: "WeChat 官方微信", url: "/contact#wechat" },
      { platform: "WhatsApp 在线咨询", url: "https://wa.me/8613800000000" },
      { platform: "LinkedIn 企业主页", url: "https://linkedin.com/company/chengming-printing" },
      { platform: "YouTube 视频展厅", url: "https://youtube.com/@chengming-printing" },
    ],
    copyright: "© 2026 佛山市诚铭印刷有限公司 (Foshan Chengming Printing Co., Ltd.). All rights reserved.",
    icp_beian: "粤ICP备2026018888号-1",
    gongan_beian: "粤公网安备 44060502001888号",
    privacy_url: "/privacy",
    terms_url: "/terms",
  },
  en: {
    slogan: "Precision Print Engineering · Certified Color Fidelity · Global Delivery",
    company_intro: "Foshan Chengming Printing Co., Ltd. has dedicated over two decades to manufacturing luxury hardcover books, catalogs, rigid gift packaging boxes, and corporate publications. Equipped with Heidelberg 8-color presses and Muller Martini automated binding lines, we operate in full compliance with ISO 12647-2 and FSC certification, ensuring superior print quality and prompt worldwide delivery.",
    email: "contact@chengmingprint.com",
    phone: "+86 (757) 8888-6666",
    business_hours: "Mon - Sat 08:30 - 18:00 (GMT+8)",
    address: "Chengming Printing Industrial Park, Nanhai, Foshan, Guangdong, China",
    socials: [
      { platform: "WeChat Official", url: "/contact#wechat" },
      { platform: "WhatsApp Inquiry", url: "https://wa.me/8613800000000" },
      { platform: "LinkedIn Company", url: "https://linkedin.com/company/chengming-printing" },
      { platform: "YouTube Showroom", url: "https://youtube.com/@chengming-printing" },
    ],
    copyright: "© 2026 Foshan Chengming Printing Co., Ltd. All rights reserved.",
    icp_beian: "Yue ICP No. 2026018888-1",
    gongan_beian: "Public Security Beian 44060502001888",
    privacy_url: "/privacy",
    terms_url: "/terms",
  },
}

// 1. 分类定义 (Categories Definition)
const productCategoriesData = [
  {
    slug: "hardcover",
    weight: 10,
    zh: {
      title: "精装画册与书籍 (Hardcover)",
      description: "高端锁线精装、方脊圆脊灰板装订，适用于企业形象年鉴、艺术藏品图集及奢华品牌楼书。",
      body: "## 精装画册装订工艺\n\n精装画册采用高克重进口荷兰灰板，内页穿线锁缝，配合压纹、烫金、局部UV等特种工艺，具备卓越的传世收藏质感与平摊阅读体验。",
    },
    en: {
      title: "Hardcover Books & Luxury Catalogs",
      description: "Premium case-bound books with square or round spine, ideal for corporate annuals, art portfolios, and real estate monographs.",
      body: "## Master Hardcover Binding\n\nOur hardcover bindings utilize high-density greyboards and precision Smyth sewing for true lay-flat elegance, enhanced with foil stamping and velvet soft-touch finishes.",
    },
  },
  {
    slug: "perfect-binding",
    weight: 20,
    zh: {
      title: "无线胶装杂志画册 (Perfect Binding)",
      description: "高效率工业无线胶装，书脊平整方正，适合月刊期刊、企业产品手册与商业产品目录批量印制。",
      body: "## 无线胶装工艺特色\n\n采用全自动瑞士马天尼胶装线，热熔胶附着坚韧，裁切边缘精密，满足大批量、周期紧的高端商务刊物印制诉求。",
    },
    en: {
      title: "Perfect Bound Catalogs & Magazines",
      description: "Cost-effective, square-spine industrial perfect binding engineered for high-volume catalogs, product directories, and periodicals.",
      body: "## Industrial Perfect Binding\n\nPowered by Muller Martini high-speed automated binding lines, ensuring robust spine adhesion, crisp trim lines, and swift mass turnarounds.",
    },
  },
  {
    slug: "smyth-sewn",
    weight: 25,
    zh: {
      title: "锁线胶装书刊画册 (Smyth Sewn)",
      description: "精密穿线锁缝与热熔胶结合，可 180 度平摊翻阅，专为学术典籍、艺术作品集与厚本画册打造。",
      body: "## 锁线胶装工艺特色\n\n锁线胶装将折手内页通过高强度线绳串联锁紧后再涂胶包壳，杜绝长时间翻阅掉页风险。支持大跨页图纸无缝衔接展现，兼具牢固性与舒畅翻阅体验。",
    },
    en: {
      title: "Smyth Sewn Softcover Books",
      description: "Thread-sewn signatures reinforced with adhesive for 180° lay-flat reading, designed for monographs, academic texts, and art portfolios.",
      body: "## Smyth Sewn Binding Excellence\n\nSmyth sewing stitches folded signatures with high-tensile threads before gluing, preventing page fallout over decades of use while ensuring true lay-flat panoramic views.",
    },
  },
  {
    slug: "pur-binding",
    weight: 30,
    zh: {
      title: "PUR 高耐候胶装画册 (PUR Binding)",
      description: "采用进口 PUR 反应型热熔胶装订，耐高低温翻折，极适合加厚铜版纸与特种纸跨页图册。",
      body: "## PUR 强力胶装优势\n\nPUR 胶水固化后具备强韧分子交联，即使在严寒与酷暑环境下反复翻阅亦不脱页，大幅提升高克重特种纸画册的使用寿命。",
    },
    en: {
      title: "PUR Heavy-Duty Bound Catalogs",
      description: "Engineered with polyurethane reactive adhesive for unmatched fold endurance and temperature resistance across heavyweight stocks.",
      body: "## The Strength of PUR Binding\n\nPUR hot-melt creates permanent molecular cross-links that resist extreme temperatures and page pullouts, making it the premier choice for thick coated stocks.",
    },
  },
  {
    slug: "saddle-stitch",
    weight: 40,
    zh: {
      title: "骑马钉宣传册 (Saddle Stitch)",
      description: "轻便快捷的金属扁丝骑马钉装订，全景 180 度跨页平展，性价比卓越，适合展会快印与轻量宣传单行本。",
      body: "## 骑马钉宣传册制作\n\n适用于 8P 至 64P 轻型图册，配合双面过哑膜或水性光油，色彩艳丽翻阅轻便，是各类展会发布会核心物料。",
    },
    en: {
      title: "Saddle-Stitched Booklets & Brochures",
      description: "Lightweight, wire-stitched booklets opening 180° flat, perfect for marketing handbooks, trade show brochures, and annual guides.",
      body: "## Swift Saddle Stitching\n\nIdeal for 8 to 64 pages publications. Delivers full-spread visual continuity and unmatched economy for high-volume corporate giveaways.",
    },
  },
  {
    slug: "packaging-box",
    weight: 50,
    zh: {
      title: "精品包装礼盒 (Rigid Packaging Boxes)",
      description: "定制天地盖、书型翻盖、抽屉式卡盒包装，提供一体化结构设计、打样与精工组装。",
      body: "## 高端精品包装定制\n\n精选特种防潮卡纸与高刚性板材，搭配击凸烫金、丝印局部闪光砂工艺，赋予礼品与工业终端极佳的开箱尊贵感。",
    },
    en: {
      title: "Rigid Gift & Packaging Boxes",
      description: "Custom telescopic, clamshell, and drawer rigid boxes crafted for luxury consumer goods, tech devices, and boutique gifts.",
      body: "## Luxury Packaging Engineering\n\nEngineered with robust structural rigid boards, magnetic enclosures, and precision multi-layer foil embossings to elevate brand perception.",
    },
  },
  {
    slug: "wire-o",
    weight: 60,
    zh: {
      title: "精装双线圈台历画册 (Wire-O Binding)",
      description: "金属双线圈活页装订，360 度顺畅翻转，常用于企业商务台历、操作说明指南与培训记事本。",
      body: "## 金属线圈装订特点\n\n提供金色、银色、哑黑多种包胶双线圈选型，翻页自如平整，内页便于书写与长期翻阅。",
    },
    en: {
      title: "Wire-O Calendars & Spiral Manuals",
      description: "Durable twin-loop wire binding enabling 360-degree flat rotation, designed for executive desk calendars and technical manuals.",
      body: "## Precision Wire-O Solutions\n\nFeaturing electroplated anti-rust twin-loop wire spools, allowing seamless page turning, lay-flat note taking, and premium utility.",
    },
  },
  {
    slug: "corporate-collateral",
    weight: 70,
    zh: {
      title: "企业商务物料与封套 (Corporate Collateral)",
      description: "标准化企业封套、风琴折页、名片证书及商务文仪定制印刷，确保品牌色彩 VI 体系高度统一。",
      body: "## 严谨的品牌 VI 色彩复现\n\n针对全球企业品牌标准，采用 ISO 12647-2 色彩标准与爱色丽闭环色差仪，保证专色与四色印刷各批次色差 Delta E < 1.5。",
    },
    en: {
      title: "Corporate Collateral & Presentation Folders",
      description: "Business presentation folders, accordion brochures, stationery, and certificates aligned with rigorous enterprise brand guidelines.",
      body: "## Standardized Brand Color Fidelity\n\nCalibrated under ISO 12647-2 standards with X-Rite spectrophotometers to guarantee Delta E < 1.5 color variance across global brand assets.",
    },
  },
]

const machineCategoriesData = [
  {
    slug: "sheetfed-press",
    weight: 10,
    zh: {
      title: "平张胶印机 (Sheetfed Offset Presses)",
      description: "超高精度对开、全开多色联线上光平张印刷机组，书刊画册与包装彩盒的核心生产设备。",
      body: "平张对开印刷机组具备最高 18,000 印张/小时的工业生产能力，配备在线分光光度计与全自动换版系统。",
    },
    en: {
      title: "Sheetfed Offset Presses",
      description: "High-precision format 70/100 multi-color offset presses with inline coater, powering luxury catalogs and packaging.",
      body: "Delivering up to 18,000 sheets per hour with closed-loop spectrophotometric inking and automated simultaneous plate changes.",
    },
  },
  {
    slug: "web-press",
    weight: 20,
    zh: {
      title: "商业轮转印刷机 (Commercial Web Presses)",
      description: "高速商业轮转机组，支持大批量期刊报刊与商业超市宣传册的联机折页高速印制。",
      body: "时速达 50,000 份以上的大型轮转机组，兼具热固油墨与联机自动裁切折页，大幅缩短百万级超大订单生产周期。",
    },
    en: {
      title: "Commercial Web Offset Presses",
      description: "Ultra-high-speed web printing systems for massive volume publication runs, periodicals, and direct mail flyers.",
      body: "Running at speeds exceeding 50,000 impressions per hour with heatset drying ovens and inline automated combination folders.",
    },
  },
  {
    slug: "digital-press",
    weight: 30,
    zh: {
      title: "数字直印与打样机 (Digital & Prototyping Presses)",
      description: "高保真数码快印打样设备，支持可变数据印刷、个性化定制及打样所见即所得。",
      body: "配备广色域数码打样引擎与 Panton 色谱直出校正，为客户签样和极小批量个性化物料提供即时响应。",
    },
    en: {
      title: "Industrial Digital & Prototyping Presses",
      description: "High-fidelity digital proofers and presses supporting variable data, on-demand short runs, and certified press proofs.",
      body: "Equipped with wide-gamut digital imaging engines calibrated directly to offset standards for true What-You-See-Is-What-You-Get accuracy.",
    },
  },
  {
    slug: "post-press",
    weight: 40,
    zh: {
      title: "印后装订联动线 (Automated Post-Press Lines)",
      description: "包括全自动骑马钉联动线、胶装机、精装皮壳机及锁线机等全套印后成型设备。",
      body: "印后装订决定了印品的最终触感与结构耐用性。全进口自动化装订线确保书背平直、折页精准无毛边。",
    },
    en: {
      title: "Automated Post-Press & Binding Lines",
      description: "Comprehensive binding machinery including automatic saddle stitchers, perfect binders, casemakers, and thread sewers.",
      body: "Post-press finishing dictates tactile luxury. Automated European lines ensure razor-sharp trims, square spines, and flaw-free folding.",
    },
  },
  {
    slug: "finishing-equipment",
    weight: 50,
    zh: {
      title: "特种工艺与裁切设备 (Surface Finishing & Cutting)",
      description: "高精密电脑程控裁纸机、自动全息烫金机、模切机与数码光油增效机。",
      body: "提供局部 3D 浮雕烫金、深压纹、激光镭射与异形模切，为高端印品赋予视觉冲击力与防伪功能。",
    },
    en: {
      title: "Surface Finishing, Stamping & Die-Cutting",
      description: "Computer-controlled paper guillotines, holographic hot-foil stampers, high-speed platen die-cutters, and digital embellishers.",
      body: "Delivering tactile 3D relief stamping, deep blind debossing, optical holographic foils, and micron-accurate die-cuts.",
    },
  },
  {
    slug: "other-equipment",
    weight: 60,
    zh: {
      title: "辅助与质检系统 (Ancillary & QA Systems)",
      description: "数字 CTP 激光直接制版机、大幅面爱普生数码打样机及专业分光光度质检系统。",
      body: "## 印前与质检辅助设备\n\n配备柯达全自动免冲洗 CTP 制版系统与爱色丽分光测色仪，从版材曝光网点到印刷成品实现全程微米级数字化管控。",
    },
    en: {
      title: "Ancillary & Quality Assurance Systems",
      description: "Direct-to-plate thermal CTP units, contract digital proofing engines, and closed-loop spectrophotometric testing instruments.",
      body: "## Precision Prepress & Metrology Fleet\n\nEquipped with automated process-free thermal CTP platemakers and X-Rite spectrophotometers, securing micron-level control from prepress imaging to press runs.",
    },
  },
]

const articleCategoriesData = [
  {
    slug: "industry-trends",
    weight: 10,
    zh: {
      title: "行业资讯与行情 (Industry Trends)",
      description: "原纸木浆大宗行情深度解析、海运运费指数以及全球商业印刷市场供需分析。",
      body: "追踪国内与国际纸浆期货、铜版纸/特种纸价格波动与宏观政策，为大宗采购决策提供科学参考。",
    },
    en: {
      title: "Industry Trends & Market Insights",
      description: "In-depth updates on global pulp prices, paper commodity markets, container shipping freight, and supply trends.",
      body: "Monitoring pulp futures, supply chain disruptions, and global printing raw material price cycles to empower corporate procurement.",
    },
  },
  {
    slug: "tech-insights",
    weight: 20,
    zh: {
      title: "印刷工艺与色彩管理 (Print Tech & Color)",
      description: "涵盖胶印、色彩校准、网点扩大补偿、油墨粘度控制与装订抗拉强度等核心技术科普。",
      body: "聚焦于工业级印刷制造核心技术要点，剖析 ISO 12647 国际色彩管理与各特种工艺的操作要诀。",
    },
    en: {
      title: "Print Technology & Color Science",
      description: "Technical deep-dives into offset inking, ICC profile conversions, dot gain curves, and structural binding durability.",
      body: "Focusing on core printing manufacturing science, ISO 12647 color management protocols, and specialized craftsmanship techniques.",
    },
  },
  {
    slug: "design-prep",
    weight: 30,
    zh: {
      title: "印前规范与设计指南 (Prepress Guidelines)",
      description: "出血位设置、CMYK分色转谱、黑版四色陷印、特种工艺矢量蒙版制作专业指南。",
      body: "帮助平面设计师与品牌采购主管规避印前失误，从源头杜绝文字锯齿、色差偏色与装订切字事故。",
    },
    en: {
      title: "Prepress Guidelines & Design Specs",
      description: "Practical guides on bleed margins, CMYK color profiles, rich black trapping, and vector spot UV masking.",
      body: "Empowering graphic designers and art directors to eliminate prepress pitfalls, avoid clipping errors, and deliver press-ready artwork.",
    },
  },
  {
    slug: "eco-friendly",
    weight: 40,
    zh: {
      title: "绿色印刷与环保认证 (Green Printing)",
      description: "FSC 森林产销监管链认证、大豆油墨应用、水性环保光油与印刷碳足迹核算标准。",
      body: "倡导可持续绿色印刷实践，为出海企业及跨国品牌提供符合欧洲与北美环保标准的零碳印刷解决方案。",
    },
    en: {
      title: "Sustainable & Green Printing",
      description: "FSC chain of custody, eco-friendly soy inks, water-based coatings, and carbon footprint reduction standards.",
      body: "Advancing sustainable print practices for global brands, ensuring full compliance with European and North American environmental directives.",
    },
  },
  {
    slug: "company-news",
    weight: 50,
    zh: {
      title: "诚铭动态与展会纪实 (Company News & Events)",
      description: "诚铭印刷设备升级投产公告、国际印刷展会参展纪实与重点大客户合作签约快讯。",
      body: "记录诚铭印刷的发展足迹、智能化车间投产进程与全球交流盛况。",
    },
    en: {
      title: "Company News & Global Expos",
      description: "Equipment commissioning announcements, international trade expo reports, and corporate partnership highlights.",
      body: "Chronicles of Chengming Printing's technological innovations, new equipment investments, and worldwide partnerships.",
    },
  },
  {
    slug: "exhibitions",
    weight: 60,
    zh: {
      title: "展会与行业盛会 (Expos & Events)",
      description: "全球知名国际印刷展会、德国德鲁巴展、法兰克福书展参展速递与行业技术交流峰会报道。",
      body: "## 诚铭全球展会足迹\n\n追踪全球印刷包装前沿展会，展示诚铭印刷最新工艺成果与绿色智造方案，与全球出版品牌共商合作。",
    },
    en: {
      title: "Trade Expos & Global Events",
      description: "Reports from major international print expos, Drupa, Frankfurt Book Fair, and global publishing summits.",
      body: "## Global Exhibition Highlights\n\nHighlighting Chengming's innovations at premier international trade events and sharing green manufacturing breakthroughs with global partners.",
    },
  },
]

// 2. 项目案例定义 (10 Client Projects)
const projectsData = [
  {
    slug: "gugong-cultural-heritage-series",
    category: "文化艺术",
    status: "已结案",
    client: "故宫文化创意传播中心",
    year: 2025,
    weight: 10,
    zh: {
      title: "故宫青铜礼乐典藏珍本书册印制项目",
      description: "采用高精度六色宽色域印刷与荷兰灰板布面烫金，展现国宝级青铜重器的古朴厚重。",
      body: "本项目全书 360P，使用 157g 进口超感艺术特种纸。全书封面定制织锦缎布面，由资深装订技师手工裱糊，达到博物馆级典藏标准。",
    },
    en: {
      title: "Forbidden City Bronze Artifacts Monograph",
      category_en: "Cultural Arts",
      client_en: "Palace Museum Cultural Center",
      description: "6-color wide-gamut printing with silk fabric gold foil stamping, capturing ancient bronze masterpieces.",
      body: "A 360-page heirloom edition printed on 157gsm tactile art paper, hand-bound with archival-grade woven brocade cloth.",
    },
  },
  {
    slug: "mercedes-benz-centenary-vip",
    category: "商业品牌",
    status: "持续服务",
    client: "梅赛德斯-奔驰 (中国)",
    year: 2025,
    weight: 20,
    zh: {
      title: "梅赛德斯-奔驰迈巴赫贵宾典藏图册",
      description: "深黑触感膜结合局部 3D 浮雕亮光，呈现顶级奢华座驾的非凡质感。",
      body: "采用德国海德堡 XL106 八色胶印机印制，黑色墨层浓郁深邃。配合精密天地盖礼盒，为车主带来尊贵的开箱仪式感。",
    },
    en: {
      title: "Mercedes-Maybach Exclusive Owner Monograph",
      category_en: "Commercial Brand",
      client_en: "Mercedes-Benz China",
      description: "Deep black soft-touch lamination with precision 3D embossed gloss lacquer for flagship luxury vehicles.",
      body: "Produced on the Heidelberg XL106 8-color press with rich neutral black density, packaged in a custom rigid clamshell box.",
    },
  },
  {
    slug: "dji-global-product-manuals",
    category: "科技创新",
    status: "持续服务",
    client: "大疆创新科技 (DJI)",
    year: 2026,
    weight: 30,
    zh: {
      title: "大疆全球旗舰无人机多语种操作指南",
      description: "采用超薄 60g 环保双胶纸与全自动折页技术，精巧便携且图文锐利清晰。",
      body: "服务大疆全球 40+ 语言市场，支持极高折页精度与耐折抗撕裂指标，实现大批量准时全球交付。",
    },
    en: {
      title: "DJI Global Multilingual Drone Operations Manuals",
      category_en: "Tech Innovation",
      client_en: "DJI Innovation",
      description: "Printed on lightweight 60gsm woodfree paper with micro-folding for global retail shipments.",
      body: "Serving over 40 language markets worldwide, engineered for high tear resistance and pocketable precision folding.",
    },
  },
  {
    slug: "poly-real-estate-luxury-catalog",
    category: "地产建筑",
    status: "已结案",
    client: "保利置业集团",
    year: 2025,
    weight: 40,
    zh: {
      title: "保利天悦湾顶级滨海豪宅推介画册",
      description: "横开大度八开巨幅画册，双面超高精度微米上光，呈现震撼海景视野。",
      body: "运用专色海蓝联线上光工艺，大跨页平摊无缝折合，完美复刻天际线海景与建筑精工细节。",
    },
    en: {
      title: "Poly Real Estate Waterfront Estate Brochure",
      category_en: "Real Estate & Architecture",
      client_en: "Poly Property Group",
      description: "Landscape oversized format with dual-sided high-definition gloss varnish for oceanic panoramas.",
      body: "Utilizing proprietary oceanic spot inks and seamless lay-flat stitching to showcase coastal architectural grandeur.",
    },
  },
  {
    slug: "tencent-annual-esg-publication",
    category: "学术出版",
    status: "已结案",
    client: "腾讯控股有限公司",
    year: 2025,
    weight: 50,
    zh: {
      title: "腾讯可持续社会价值与环境发展报告",
      description: "全书获 FSC 100% 环保森林认证，使用植物大豆环保油墨，践行低碳印刷典范。",
      body: "严控全流程生产碳足迹，从原纸选型到无溶剂环保覆膜，生动诠释科技向善的绿色企业愿景。",
    },
    en: {
      title: "Tencent Annual ESG & Sustainability Publication",
      category_en: "Academic Publishing",
      client_en: "Tencent Holdings",
      description: "100% FSC certified publication printed entirely with plant-based bio soy inks.",
      body: "Tracking lifecycle carbon emissions from paper pulping to solvent-free thermal lamination.",
    },
  },
  {
    slug: "beijing-universal-resort-brochures",
    category: "商业品牌",
    status: "持续服务",
    client: "北京环球度假区",
    year: 2025,
    weight: 60,
    zh: {
      title: "北京环球度假区沉浸式探索指南与门票封套",
      description: "采用高饱和度高光铜版纸印刷，色彩鲜亮浓郁，耐翻耐磨防水防污。",
      body: "日均吞吐印量数万份，经受严苛户外游园环境翻折考验，持久维持鲜明绚丽的视觉效果。",
    },
    en: {
      title: "Universal Studios Resort Explorer Guide & Ticket Folders",
      category_en: "Commercial Brand",
      client_en: "Universal Beijing Resort",
      description: "High-saturation gloss art printing with water-repellent coating for park navigation.",
      body: "Engineered for tens of thousands of daily park visitors, durable against rain, folding, and high-frequency handling.",
    },
  },
  {
    slug: "china-national-geography-monographs",
    category: "文化艺术",
    status: "已结案",
    client: "中国国家地理杂志社",
    year: 2024,
    weight: 70,
    zh: {
      title: "《中国最美秘境》摄影典藏画册",
      description: "FM 调频网点 10 微米极细腻印刷，极致还原雪山、峡谷与星空的细微层次。",
      body: "告别传统网点花纹，采用视高迪数码浮雕和调频网点还原技术，让每一幅大自然震撼景观栩栩如生。",
    },
    en: {
      title: "China National Geography Photographic Masterwork",
      category_en: "Cultural Arts",
      client_en: "China National Geography Press",
      description: "Stochastic FM 10-micron screening delivering hyper-detailed gradation across natural landscapes.",
      body: "Eliminating dot rosettes to recreate mountain textures, deep twilight shadows, and glacial ice clarity.",
    },
  },
  {
    slug: "shanghai-museum-bronze-masterpieces",
    category: "文化艺术",
    status: "已结案",
    client: "上海博物馆",
    year: 2025,
    weight: 80,
    zh: {
      title: "上海博物馆特展文物图录珍藏本",
      description: "专金专银金属油墨丝网点缀，手工锁线圆脊精装，呈现历史文物的庄重沉淀。",
      body: "特约色彩专家跟机调校青铜专色，全书经恒温恒湿无酸处理，长久翻阅不泛黄褪色。",
    },
    en: {
      title: "Shanghai Museum Special Antiquities Exhibition Catalog",
      category_en: "Cultural Arts",
      client_en: "Shanghai Museum",
      description: "Metallic specialty gold and silver inking with hand-sewn rounded spine hardcover casing.",
      body: "Calibrated directly alongside artifact conservators, printed on acid-free archival stocks to resist aging.",
    },
  },
  {
    slug: "huawei-flagship-packaging-solution",
    category: "科技创新",
    status: "持续服务",
    client: "华为终端有限公司",
    year: 2026,
    weight: 90,
    zh: {
      title: "华为顶级商务旗舰折叠屏手机礼品包装方案",
      description: "高精密天地盖结构，吸音阻尼开箱体验，内衬无缝环保纸塑一体成型。",
      body: "四角拼缝公差控制在 0.2mm 内，配合特种金属拉丝触感面纸，定义高端科技数码开箱新标杆。",
    },
    en: {
      title: "Huawei Executive Foldable Device Packaging Suite",
      category_en: "Tech Innovation",
      client_en: "Huawei Device Corp",
      description: "Ultra-precision rigid box engineering with acoustic-damped opening experience.",
      body: "Crafted with ±0.2mm tight tolerance mitering and metallic brushed exterior wrap for flagship devices.",
    },
  },
  {
    slug: "harbin-ice-snow-tourism-album",
    category: "商业品牌",
    status: "已结案",
    client: "黑龙江文化旅游投资集团",
    year: 2025,
    weight: 100,
    zh: {
      title: "哈尔滨冰雪大世界冬季视觉官方宣传画册",
      description: "采用局部雪花逆向磨砂 UV 与荧光专色，重现冰雕晶莹剔透与绚烂冰灯夜景。",
      body: "逆向光油形成独特沙感磨砂触感，与高光冰雪质感形成强烈对比，成为哈尔滨冰雪文旅最具口碑的视觉名片。",
    },
    en: {
      title: "Harbin Ice & Snow World Tourism Commemorative Album",
      category_en: "Commercial Brand",
      client_en: "Harbin Tourism Group",
      description: "Drip-off granular sand UV texture recreating crystalline ice sculptures under night illumination.",
      body: "High-contrast matte tactile effects juxtaposed with mirror gloss highlights, showcasing northern winter wonderlands.",
    },
  },
]

// 3. 机器设备基础数据 (20 Machines)
const machinesSeedData = [
  {
    slug: "heidelberg-speedmaster-xl-106-8-l",
    category: "sheetfed-press",
    brand: "海德堡 (Heidelberg)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "德国海德堡速霸 XL 106 八色加联线上光平张胶印机",
      description: "工业级对开八色胶印旗舰，最高时速达 18,000 张，支持双面 8 色一次完成并联线上光干燥。",
      specs: {
        model: "Speedmaster XL 106-8+L",
        max_size: "750 × 1060 mm (全对开幅面)",
        colors: "8 色 + 在线水性/UV 联线上光机组",
        speed: "18,000 印张/小时",
        year: 2023,
      },
    },
    en: {
      title: "Heidelberg Speedmaster XL 106-8+L Offset Press",
      description: "Flagship 8-color format 106 press with inline coater, running up to 18,000 sph with simultaneous inking.",
      specs: {
        model: "Speedmaster XL 106-8+L",
        max_size: "750 × 1060 mm",
        colors: "8 Colors + Inline Aqueous/UV Coater",
        speed: "18,000 sheets/hour",
        year: 2023,
      },
    },
  },
  {
    slug: "komori-lithrone-g40-advance",
    category: "sheetfed-press",
    brand: "小森 (Komori)",
    year: 2024,
    for_sale: false,
    zh: {
      title: "日本小森超级丽色龙 GL-640+H-UV 智慧平张胶印机",
      description: "配备 H-UV 快速固化系统的高精度 6 色平张机，即印即干，专为特种纸与高精画册打造。",
      specs: {
        model: "Lithrone GL-640 Advance",
        max_size: "720 × 1030 mm",
        colors: "6 色 + H-UV 即时固化系统",
        speed: "16,500 印张/小时",
        year: 2024,
      },
    },
    en: {
      title: "Komori Lithrone G40 Advance 6-Color H-UV Press",
      description: "High-productivity 6-color offset press equipped with instant H-UV curing for coated and specialty stocks.",
      specs: {
        model: "Lithrone GL-640 Advance",
        max_size: "720 × 1030 mm",
        colors: "6 Colors + H-UV Instant Curing",
        speed: "16,500 sheets/hour",
        year: 2024,
      },
    },
  },
  {
    slug: "manroland-700-evolution",
    category: "sheetfed-press",
    brand: "曼罗兰 (Manroland)",
    year: 2022,
    for_sale: false,
    zh: {
      title: "德国曼罗兰 ROLAND 700 Evolution 卓越版五色机",
      description: "享誉全球的墨色均匀度控制系统，具备出色的大面积重色网点平服性与坚固耐磨结构。",
      specs: {
        model: "ROLAND 700 Evolution Elite",
        max_size: "740 × 1040 mm",
        colors: "5 色 + 双上光机组",
        speed: "18,200 印张/小时",
        year: 2022,
      },
    },
    en: {
      title: "Manroland ROLAND 700 Evolution 5-Color Press",
      description: "World-class inking stability delivering flat solid reproduction and exceptional mechanical longevity.",
      specs: {
        model: "ROLAND 700 Evolution Elite",
        max_size: "740 × 1040 mm",
        colors: "5 Colors + Double Coater",
        speed: "18,200 sheets/hour",
        year: 2022,
      },
    },
  },
  {
    slug: "heidelberg-speedmaster-cd-102-4",
    category: "sheetfed-press",
    brand: "海德堡 (Heidelberg)",
    year: 2021,
    for_sale: true,
    zh: {
      title: "德国海德堡速霸 CD 102 四色平张胶印机 (对外转让/销售)",
      description: "经典耐用对开四色胶印机，车况极佳，支持厚薄纸通用印刷，现诚意对外销售。",
      specs: {
        model: "Speedmaster CD 102-4",
        max_size: "720 × 1020 mm",
        colors: "标准 4 色",
        speed: "15,000 印张/小时",
        year: 2021,
      },
    },
    en: {
      title: "Heidelberg Speedmaster CD 102 4-Color Press (For Sale)",
      description: "Classic durable 4-color offset press in pristine operational condition, handles lightweight papers and rigid boards.",
      specs: {
        model: "Speedmaster CD 102-4",
        max_size: "720 × 1020 mm",
        colors: "Standard 4 Colors",
        speed: "15,000 sheets/hour",
        year: 2021,
      },
    },
  },
  {
    slug: "kba-rapida-106-x",
    category: "sheetfed-press",
    brand: "高宝 (Koenig & Bauer)",
    year: 2024,
    for_sale: false,
    zh: {
      title: "德国高宝利必达 Rapida 106 X 超高速六色加UV上光机",
      description: "最高速度达 20,000 印张/小时的世界级生产力胶印机，配备 QualiTronic 联机闭环色彩检测仪。",
      specs: {
        model: "Rapida 106 X",
        max_size: "740 × 1060 mm",
        colors: "6 色 + 联线多重 UV 上光",
        speed: "20,000 印张/小时",
        year: 2024,
      },
    },
    en: {
      title: "Koenig & Bauer Rapida 106 X Ultra High-Speed Press",
      description: "World benchmark in production speed operating at 20,000 sheets/hour with inline QualiTronic closed-loop color scanning.",
      specs: {
        model: "Rapida 106 X",
        max_size: "740 × 1060 mm",
        colors: "6 Colors + Inline UV Varnish",
        speed: "20,000 sheets/hour",
        year: 2024,
      },
    },
  },
  {
    slug: "heidelberg-m600-commercial-web",
    category: "web-press",
    brand: "海德堡 (Heidelberg)",
    year: 2022,
    for_sale: false,
    zh: {
      title: "德国海德堡 M600 商业热固型轮转印刷机",
      description: "每小时 50,000 份高速双面全彩轮转机，配备高效烘箱与自动张力控制，专攻超大批量书刊。",
      specs: {
        model: "Heidelberg M600 Cutoff 546mm",
        max_size: "卷筒纸幅宽 965 mm",
        colors: "双面 4+4 色",
        speed: "50,000 份/小时",
        year: 2022,
      },
    },
    en: {
      title: "Heidelberg M600 Commercial Heatset Web Press",
      description: "50,000 iph commercial heatset web press featuring automated web tension control for million-copy publications.",
      specs: {
        model: "Heidelberg M600 Cutoff 546mm",
        max_size: "Web width 965 mm",
        colors: "4+4 Full Color Both Sides",
        speed: "50,000 copies/hour",
        year: 2022,
      },
    },
  },
  {
    slug: "komori-system-38s-commercial-web",
    category: "web-press",
    brand: "小森 (Komori)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "日本小森 System 38S 商业热固轮转印刷机",
      description: "自动化水平极高的 16P 商业轮转机组，支持快速换卷与联机高速针孔折页成型。",
      specs: {
        model: "System 38S High-Speed Web",
        max_size: "卷筒纸幅宽 965 mm",
        colors: "双面 4+4 色",
        speed: "60,000 份/小时",
        year: 2023,
      },
    },
    en: {
      title: "Komori System 38S Commercial Web Press",
      description: "Fully automated 16-page commercial web press designed for rapid roll splicing and high-speed inline folding.",
      specs: {
        model: "System 38S High-Speed Web",
        max_size: "Web width 965 mm",
        colors: "4+4 Dual-Sided Color",
        speed: "60,000 impressions/hour",
        year: 2023,
      },
    },
  },
  {
    slug: "goss-community-coldset-web",
    category: "web-press",
    brand: "高斯 (Goss)",
    year: 2021,
    for_sale: true,
    zh: {
      title: "高斯冷固型报业与商业期刊轮转印刷机组",
      description: "经典高速冷固轮转机，运行稳定，适合各类大中型期刊与报纸印刷，欢迎考察转让。",
      specs: {
        model: "Goss Community 4-High",
        max_size: "纸幅 890 mm",
        colors: "4+4 彩色塔组",
        speed: "35,000 份/小时",
        year: 2021,
      },
    },
    en: {
      title: "Goss Community Coldset Web Press (Available For Sale)",
      description: "Time-tested coldset web printing system, ideal for regional newspapers, directories, and trade gazettes.",
      specs: {
        model: "Goss Community 4-High",
        max_size: "Web width 890 mm",
        colors: "4+4 Color Tower",
        speed: "35,000 copies/hour",
        year: 2021,
      },
    },
  },
  {
    slug: "scodix-ultra-2000-enhancement-press",
    category: "digital-press",
    brand: "视高迪 (Scodix)",
    year: 2024,
    for_sale: false,
    zh: {
      title: "以色列视高迪 Scodix Ultra 2000 工业级数字上光增效机",
      description: "数字 3D 浮雕光油、局部数字烫金与盲文一次性成型，免开版即刻呈现奢华质感。",
      specs: {
        model: "Scodix Ultra 2000 Pro",
        max_size: "545 × 788 mm (B2+ 幅面)",
        colors: "9种数字特种增效 (金/银/全息/3D光油)",
        speed: "1,250 印张/小时",
        year: 2024,
      },
    },
    en: {
      title: "Scodix Ultra 2000 Industrial Digital Enhancement Press",
      description: "Toolless digital 3D spot UV polymer enhancement, digital hot foil, and variable textures in a single pass.",
      specs: {
        model: "Scodix Ultra 2000 Pro",
        max_size: "545 × 788 mm (B2+ Format)",
        colors: "9 Digital Effects (Gold/Silver/Hologram/3D Gloss)",
        speed: "1,250 sheets/hour",
        year: 2024,
      },
    },
  },
  {
    slug: "hp-indigo-12000-digital-press",
    category: "digital-press",
    brand: "惠普 (HP Indigo)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "惠普 HP Indigo 12000 高清对开数码印刷机",
      description: "电子油墨技术（ElectroInk），媲美传统胶印的细腻网点，支持特种艺术纸快速打样与可变防伪印刷。",
      specs: {
        model: "HP Indigo 12000 HD",
        max_size: "750 × 530 mm",
        colors: "7 色拓展色域 (含白墨与荧光色)",
        speed: "4,600 印张/小时",
        year: 2023,
      },
    },
    en: {
      title: "HP Indigo 12000 HD Digital Sheetfed Press",
      description: "Liquid ElectroInk technology delivering offset-matching dot fidelity with 7-color wide gamut and opaque white.",
      specs: {
        model: "HP Indigo 12000 HD",
        max_size: "750 × 530 mm",
        colors: "7 Colors (White, Fluorescent, CMYK+OV)",
        speed: "4,600 sheets/hour",
        year: 2023,
      },
    },
  },
  {
    slug: "muller-martini-alegro-perfect-binder",
    category: "post-press",
    brand: "马天尼 (Muller Martini)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "瑞士马天尼 Alegro 全自动工业级无线胶订联动线",
      description: "配有 16 组智能配页机与自动厚度检测，支持 EVA 及 PUR 双胶槽切换，书背成型刚直挺拔。",
      specs: {
        model: "Muller Martini Alegro 7000",
        max_size: "书本厚度 1.5 - 65 mm",
        colors: "配备三面切纸联线机组",
        speed: "7,000 册/小时",
        year: 2023,
      },
    },
    en: {
      title: "Muller Martini Alegro Industrial Perfect Binding Line",
      description: "Equipped with 16 gathering stations, dynamic optical barcode readers, and dual EVA/PUR adhesive tanks.",
      specs: {
        model: "Muller Martini Alegro 7000",
        max_size: "Book thickness 1.5 - 65 mm",
        colors: "Integrated Orbit 3-Knife Trimmer",
        speed: "7,000 books/hour",
        year: 2023,
      },
    },
  },
  {
    slug: "kolbus-bf-530-hardcover-line",
    category: "post-press",
    brand: "柯尔布斯 (Kolbus)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "德国柯尔布斯 KOLBUS BF 530 全自动精装书刊生产线",
      description: "全球精装行业标杆设备，从书芯压平、三面修切、起脊圆脊到上壳扫衬全流程自动化一贯作业。",
      specs: {
        model: "KOLBUS BF 530 Casemaker Line",
        max_size: "最大书芯幅面 280 × 375 mm",
        colors: "全自动圆脊/方脊成型模块",
        speed: "70 本/分钟",
        year: 2023,
      },
    },
    en: {
      title: "Kolbus BF 530 Automated Hardcover Book Production Line",
      description: "The gold standard in luxury case binding, automating smashing, rounding, backing, headbanding, and casing-in.",
      specs: {
        model: "KOLBUS BF 530 Casemaker Line",
        max_size: "Max book block 280 × 375 mm",
        colors: "Round and Square Spine Modules",
        speed: "70 books/minute",
        year: 2023,
      },
    },
  },
  {
    slug: "muller-martini-primera-pro-stitcher",
    category: "post-press",
    brand: "马天尼 (Muller Martini)",
    year: 2024,
    for_sale: false,
    zh: {
      title: "瑞士马天尼 Primera PRO 高速全自动骑马订联动线",
      description: "配有影像识别防重张与错帖监控，配备在线环切三面刀，确保宣传画册切口光洁平滑。",
      specs: {
        model: "Primera PRO High-Speed",
        max_size: "最大开本 310 × 480 mm",
        colors: "8 配页站 + 自动封面折页",
        speed: "14,000 册/小时",
        year: 2024,
      },
    },
    en: {
      title: "Muller Martini Primera PRO Automated Saddle Stitcher",
      description: "High-speed saddle stitcher with ASIR3 optical recognition sensors, automatic caliper thickness detection, and inline trimmer.",
      specs: {
        model: "Primera PRO High-Speed",
        max_size: "Max trim format 310 × 480 mm",
        colors: "8 Feeders + Cover Folder Feeder",
        speed: "14,000 cycles/hour",
        year: 2024,
      },
    },
  },
  {
    slug: "aster-pro-automatic-book-sewing",
    category: "post-press",
    brand: "麦恩特 (Meccanotecnica Aster)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "意大利阿斯达 Aster PRO 高速全自动锁线机",
      description: "精装画册与辞书书芯锁线的精密核心，最高转速 12,000 针/小时，针脚紧密平整永不松线。",
      specs: {
        model: "Aster PRO 52",
        max_size: "最大配页尺寸 320 × 420 mm",
        colors: "气动真空伺服穿针",
        speed: "12,000 帖/小时",
        year: 2023,
      },
    },
    en: {
      title: "Meccanotecnica Aster PRO Automatic Book Sewing Machine",
      description: "Italian master thread-sewing machine delivering tight, lay-flat stitching blocks with zero loose threads.",
      specs: {
        model: "Aster PRO 52",
        max_size: "Max signature 320 × 420 mm",
        colors: "Pneumatic Servo Sewing",
        speed: "12,000 signatures/hour",
        year: 2023,
      },
    },
  },
  {
    slug: "horizon-bq-480-pur-binder",
    category: "post-press",
    brand: "好利用 (Horizon)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "日本好利用 Horizon BQ-480 PUR 智慧四夹胶装机",
      description: "紧凑型全伺服控制胶装机，快速规格切换仅需数十秒，特别适合短版精工画册与样书制作。",
      specs: {
        model: "Horizon BQ-480 PUR",
        max_size: "书本厚度 1 - 65 mm",
        colors: "封闭式 PUR 挤出喷胶系统",
        speed: "1,350 册/小时",
        year: 2023,
      },
    },
    en: {
      title: "Horizon BQ-480 Automated 4-Clamp PUR Binder",
      description: "Full touchscreen servo-automated binder with quick automated size changeovers within 40 seconds.",
      specs: {
        model: "Horizon BQ-480 PUR",
        max_size: "Thickness 1 - 65 mm",
        colors: "Closed-loop PUR Extrusion Nozzle",
        speed: "1,350 books/hour",
        year: 2023,
      },
    },
  },
  {
    slug: "mbo-k8-rs-combination-folder",
    category: "post-press",
    brand: "德国MBO (MBO Folders)",
    year: 2024,
    for_sale: false,
    zh: {
      title: "德国 MBO K8 RS 全自动高速复合折页机",
      description: "最高折页时速达 275 米/分钟，配备全自动伺服调刀，杜绝纸张起褶、折痕开裂现象。",
      specs: {
        model: "MBO K8 RS High-Speed",
        max_size: "最大进纸 780 × 1200 mm",
        colors: "栅栏式加刀式高速组合折",
        speed: "275 米/分钟 (约 20,000 张/小时)",
        year: 2024,
      },
    },
    en: {
      title: "MBO K8 RS Automated High-Speed Combination Folder",
      description: "Reaching web speeds of 275 m/min with automated servo slitter shafts, preventing paper wrinkling and spine cracking.",
      specs: {
        model: "MBO K8 RS High-Speed",
        max_size: "Max sheet 780 × 1200 mm",
        colors: "Buckle & Knife Hybrid Folding",
        speed: "275 m/min",
        year: 2024,
      },
    },
  },
  {
    slug: "bobst-novacut-106-e-die-cutter",
    category: "finishing-equipment",
    brand: "博斯特 (Bobst)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "瑞士博斯特 BOBST NOVACUT 106 E 全自动高速模切机",
      description: "包装彩盒与异形图册裁切的精密机组，套准公差 ±0.05 mm，支持卡纸与厚瓦楞纸联线清废。",
      specs: {
        model: "BOBST NOVACUT 106 E",
        max_size: "760 × 1060 mm",
        colors: "自动除屑与清废单元",
        speed: "8,000 印张/小时",
        year: 2023,
      },
    },
    en: {
      title: "Bobst NOVACUT 106 E Automated Die-Cutter",
      description: "Swiss precision die-cutting system for luxury folding cartons with ±0.05mm register accuracy and inline stripping.",
      specs: {
        model: "BOBST NOVACUT 106 E",
        max_size: "760 × 1060 mm",
        colors: "Automatic Inline Stripping Unit",
        speed: "8,000 sheets/hour",
        year: 2023,
      },
    },
  },
  {
    slug: "polar-n-137-pro-high-speed-cutter",
    category: "finishing-equipment",
    brand: "波拉 (Polar)",
    year: 2024,
    for_sale: false,
    zh: {
      title: "德国波拉 POLAR N 137 PRO 电脑程控全自动切纸机组",
      description: "配备自动送纸、升降台与齐纸机的专业切纸裁切系统，裁切尺寸误差小于 0.1 毫米。",
      specs: {
        model: "POLAR N 137 PRO Pace",
        max_size: "裁切宽度 1,370 mm",
        colors: "微电脑伺服背规自动推纸",
        speed: "45 刀/分钟",
        year: 2024,
      },
    },
    en: {
      title: "Polar N 137 PRO Computer-Controlled Guillotine System",
      description: "Complete cutting system with automated jogger, stack lifter, and optical scale accuracy down to 0.1mm.",
      specs: {
        model: "POLAR N 137 PRO Pace",
        max_size: "Cutting width 1,370 mm",
        colors: "Color Touchscreen Computerized Backgauge",
        speed: "45 cuts/minute",
        year: 2024,
      },
    },
  },
  {
    slug: "kodak-magnus-q800-ctp",
    category: "other-equipment",
    brand: "柯达 (Kodak)",
    year: 2024,
    for_sale: false,
    zh: {
      title: "柯达超胜 KODAK MAGNUS Q800 超高速全自动制版机 (CTP)",
      description: "配备方形光点热敏激光成像系统，输出 2400 dpi 高保真网点，每小时制版达 70 张。",
      specs: {
        model: "MAGNUS Q800 Z-Speed",
        max_size: "最大印版 1163 × 950 mm",
        colors: "10,000 dpi 几何高保真 SQUARESPOT 光斑",
        speed: "70 张版/小时",
        year: 2024,
      },
    },
    en: {
      title: "Kodak MAGNUS Q800 Direct-to-Plate (CTP) System",
      description: "Equipped with SQUAREspot thermal imaging technology delivering 2400 dpi photorealistic offset printing plates.",
      specs: {
        model: "MAGNUS Q800 Z-Speed",
        max_size: "Plate size 1163 × 950 mm",
        colors: "SQUAREspot Thermal Imaging",
        speed: "70 plates/hour",
        year: 2024,
      },
    },
  },
  {
    slug: "gietz-fsa-870-hot-foil-stamper",
    category: "finishing-equipment",
    brand: "吉特 (Gietz)",
    year: 2023,
    for_sale: false,
    zh: {
      title: "瑞士吉特 GIETZ FSA 870 高精度平压平烫金模切机",
      description: "高端奢华包装与画册封面的烫金王者，支持微米级全息定位烫、多色箔同步烫印及深压纹。",
      specs: {
        model: "GIETZ FSA 870 Compact",
        max_size: "最大进纸 870 × 560 mm",
        colors: "6 轴全息伺服金箔输送步进",
        speed: "6,000 印张/小时",
        year: 2023,
      },
    },
    en: {
      title: "Gietz FSA 870 High-Precision Hot Foil Stamper",
      description: "Swiss flagship flatbed hot foil stamping and embossing platen press for luxury brand packaging and covers.",
      specs: {
        model: "GIETZ FSA 870 Compact",
        max_size: "Max sheet 870 × 560 mm",
        colors: "6-Shaft Servo Foil Feeders",
        speed: "6,000 sheets/hour",
        year: 2023,
      },
    },
  },
]

// 4. 生成函数：产品 (Products - 200 items)
function generateProducts() {
  const products = []
  const catSlugs = productCategoriesData.map((c) => c.slug)
  const projectSlugs = projectsData.map((p) => p.slug)

  const titlesZhPrefix = [
    "高端商务尊享企业形象画册",
    "艺术摄影与典藏书画作品集",
    "集团年度财务报告与社会责任书",
    "豪华新能源汽车尊贵车主手册",
    "滨海豪宅建筑与室内设计推介书",
    "工业智能装备与自动化产品目录",
    "高端珠宝腕表艺术定制臻藏单行本",
    "高端文创品牌礼品彩盒与天地盖套装",
    "高保真双面哑膜锁线胶装期刊",
    "全景跨页平摊骑马钉会展宣传折页",
    "精装线圈活页企业台历与手账本",
    "医疗健康与生物制药前沿白皮书",
    "奢侈品皮革手袋工艺鉴赏集",
    "全球精品酒店与度假村探索名录",
    "特种纸深压纹与烫金防伪典藏册",
    "高频电子消费品说明指南与说明书",
    "时尚服饰秋冬大秀品牌型录 (Lookbook)",
    "高等学术机构学术专著与纪念年鉴",
    "国家非遗传统技艺图录与手工册",
    "现代科技智慧城市综合解决方案集",
  ]

  const titlesEnPrefix = [
    "Executive Corporate Brand Profile & Annual Portfolio",
    "Fine Art Photography & Curated Masterpieces Monograph",
    "Enterprise Sustainable Development & Financial Report",
    "Luxury Electric Vehicle Owner Handbook & Guide",
    "Architectural Panorama & Prime Real Estate Monograph",
    "Precision Industrial Equipment & Machinery Catalog",
    "High-End Jewelry & Watchmaker Heritage Chronicle",
    "Bespoke Rigid Gift Packaging & Clamshell Box Set",
    "Lay-Flat Smyth Sewn Corporate Quarterly Magazine",
    "Panoramic 180-Degree Saddle-Stitched Exhibition Brochure",
    "Executive Wire-O Planner & Desktop Art Calendar",
    "Biomedical Research Whitepaper & Healthcare Guide",
    "Luxury Leathercraft & Haute Couture Atelier Catalog",
    "Boutique Hospitality & Global Luxury Resort Directory",
    "Specialty Paper Blind Embossed & Gold Foil Monograph",
    "Smart Consumer Electronics User Operations Guide",
    "Autumn/Winter Fashion Runway Editorial Lookbook",
    "Academic Institution Centennial Anniversary Yearbook",
    "Cultural Heritage Artifacts & Artisanal Craft Monograph",
    "Smart Metropolis Future Infrastructure Solutions Atlas",
  ]

  const paperOptionsZh = [
    { cover: "250g 太阳高白铜版纸", inner: "157g 高光铜版纸" },
    { cover: "300g 进口日本金东哑粉纸", inner: "128g 哑粉纸 (柔和护眼)" },
    { cover: "240g 德国特种超感艺术纸", inner: "140g 超感轻型纸" },
    { cover: "150g 荷兰灰板裱纯棉触感特种纸", inner: "150g 伯爵特种纸" },
    { cover: "350g 金银卡纸 (局部逆向UV)", inner: "157g 哑粉纸" },
    { cover: "280g 雅致环保原浆纯质纸", inner: "120g 纯质双胶纸" },
  ]

  const paperOptionsEn = [
    { cover: "250gsm Sun Premium Coated Artboard", inner: "157gsm Gloss Art Paper" },
    { cover: "300gsm Japanese Silk Matte Board", inner: "128gsm Eye-Care Silk Matte" },
    { cover: "240gsm German Tactile Textured Stock", inner: "140gsm Volume Tactile Paper" },
    { cover: "Greyboard Mounted with Cotton Velvet Stock", inner: "150gsm Royal Fine Uncoated" },
    { cover: "350gsm Metallic Card with Drip-Off UV", inner: "157gsm Matte Coated" },
    { cover: "280gsm Eco Recycled Virgin Pulp Stock", inner: "120gsm Uncoated Woodfree" },
  ]

  const finishZh = [
    "双面哑膜 (防刮耐磨防潮)",
    "深黑触感膜 + 局部 3D 浮雕亮光 UV",
    "高亮光膜 + 封面德国库尔兹烫哑金 (Kurz Gold)",
    "水性哑光联线上光 + 封面击凸压纹",
    "逆向磨砂磨油 + 烫电化铝玫瑰金",
    "环保水性光油 (低碳气味清新)",
  ]

  const finishEn = [
    "Dual-Sided Matte Film (Scratch & Moisture Resistant)",
    "Soft-Touch Velvet Film + 3D Spot Gloss Varnish",
    "High-Gloss Film + German Kurz Matte Gold Foil",
    "Inline Aqueous Matte Varnish + Blind Embossing",
    "Drip-Off Hybrid Granular UV + Rose Gold Foil",
    "Eco Water-Based Protective Varnish (Odor-Free)",
  ]

  const bindingZh = [
    "精装锁线 (荷兰灰板方脊装订)",
    "无线胶装 (进口环保热熔胶)",
    "PUR 高耐候环保强力胶装",
    "骑马钉 (德国防锈不锈钢扁丝)",
    "天地盖硬质手工精装盒成型",
    "金属双线圈活页装订",
  ]

  const bindingEn = [
    "Case Bound Smyth Sewn (Square Spine)",
    "Industrial Perfect Bound (Hot-Melt Adhesive)",
    "PUR High-Durability Polyurethane Bound",
    "Saddle Stitched with Stainless Steel Wire",
    "Handmade Rigid Telescopic Box Casing",
    "Twin-Loop Metallic Wire-O Spiral",
  ]

  for (let i = 1; i <= 200; i++) {
    const padIndex = String(i).padStart(3, "0")
    const slug = `product-${padIndex}`
    const catIndex = (i - 1) % catSlugs.length
    const category = catSlugs[catIndex]
    const project = projectSlugs[(i - 1) % projectSlugs.length]
    const optIndex = (i - 1) % paperOptionsZh.length
    const finishIndex = (i - 1) % finishZh.length
    const bindIndex = (i - 1) % bindingZh.length
    const pageCount = [16, 24, 32, 48, 64, 96, 128, 160, 240, 320][(i * 3) % 10]

    const titlePrefixIndex = (i - 1) % titlesZhPrefix.length
    const titleZh = `${titlesZhPrefix[titlePrefixIndex]} [NO.${padIndex}]`
    const titleEn = `${titlesEnPrefix[titlePrefixIndex]} [NO.${padIndex}]`

    const seedImg = `https://picsum.photos/seed/cm-prd-${i}/1200/800.webp`
    const seedGallery1 = `https://picsum.photos/seed/cm-prd-g1-${i}/1200/800.webp`
    const seedGallery2 = `https://picsum.photos/seed/cm-prd-g2-${i}/1200/800.webp`

    products.push({
      slug,
      category,
      project,
      sku: `CM-PRD-${padIndex}`,
      inquiry_status_zh: ["支持免费打样 & 按需定制", "大宗批量定制", "特种工艺专项服务", "可快速交付现品"][i % 4],
      inquiry_status_en: ["Free Proofing & Customization", "Mass Customization", "Special Finishing Services", "Quick Delivery Available"][i % 4],
      page_count: pageCount,
      cover_image: seedImg,
      gallery: [
        { image: seedGallery1, alt_zh: `${titleZh} - 内页工艺与色彩微距实拍 01`, alt_en: `${titleEn} - Inner spread color detail 01` },
        { image: seedGallery2, alt_zh: `${titleZh} - 封面装订与材质特写 02`, alt_en: `${titleEn} - Cover texture and binding angle 02` },
      ],
      video: {
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        title_zh: `${titleZh} 车间高清工况与打样翻阅演示视频`,
        title_en: `${titleEn} Automated Prototyping Showcase Video`,
      },
      zh: {
        title: titleZh,
        description: `采用德国海德堡工业级对开印刷设备印制，精选${paperOptionsZh[optIndex].cover}及${paperOptionsZh[optIndex].inner}，通过${bindingZh[bindIndex]}精制而成。全书色彩丰盈通透，文字锐利清晰。`,
        tags: ["商务画册", "海德堡胶印", "环保大豆油墨", "特种工艺", "企业定制"],
        cover_alt: `${titleZh} - 高清工业成品效果图`,
        specs: {
          dimensions: i % 2 === 0 ? "大16开 (210×285mm)" : "正度16开 (185×260mm)",
          cover_finish: finishZh[finishIndex],
          cover_paper: paperOptionsZh[optIndex].cover,
          inner_paper: paperOptionsZh[optIndex].inner,
          binding: bindingZh[bindIndex],
          custom_specs: [
            { label: "色彩认证", value: "ISO 12647-2 国际色彩认证" },
            { label: "建议起订量", value: "500 本起订" },
            { label: "交货周期", value: "打样确认后 5-7 个工作日" },
            { label: "环保标准", value: "FSC 森林产销监管链认证" },
          ],
        },
        body: `## 产品工艺亮点与选型建议\n\n本款 **${titleZh}** 严格贯彻诚铭印刷“印前数字打样 - 机台闭环分光测色 - 印后恒温压痕装订”的高精工序。\n\n### 制造规范\n- **开本尺寸**：大16开，页数共 **${pageCount}P**。\n- **纸张选择**：封面选用 **${paperOptionsZh[optIndex].cover}**，内页选用 **${paperOptionsZh[optIndex].inner}**。\n- **表面装饰**：**${finishZh[finishIndex]}**，有效防止手指留痕、泛黄脱色及运输划伤。\n\n### 适用业务场景\n广泛适用于国内外上市企业、高端制造品牌、画廊策展及豪华地产业主的形象展陈，支持全球集装箱托盘物流交付。`,
        seo: {
          title: `${titleZh} 定制印刷报价与工艺选型 - 诚铭印刷`,
          description: `提供 ${titleZh} 的专业印刷定制服务，支持免费色彩打样与全国极速送货。选用优质环保纸张，通过国际色彩标准认证。`,
          og_image: seedImg,
          no_index: false,
        },
      },
      en: {
        title: titleEn,
        description: `Manufactured on German Heidelberg presses with ${paperOptionsEn[optIndex].cover} and ${paperOptionsEn[optIndex].inner}. Hand-crafted via ${bindingEn[bindIndex]} with vivid color fidelity and crisp typography.`,
        tags: ["Corporate Catalog", "Offset Printing", "Soy Inks", "Luxury Packaging", "Custom Binding"],
        cover_alt: `${titleEn} - High Resolution Finished Product Angle`,
        specs: {
          dimensions: i % 2 === 0 ? "A4 Format (210×285 mm)" : "Standard 16mo (185×260 mm)",
          cover_finish: finishEn[finishIndex],
          cover_paper: paperOptionsEn[optIndex].cover,
          inner_paper: paperOptionsEn[optIndex].inner,
          binding: bindingEn[bindIndex],
          custom_specs: [
            { label: "Color Certification", value: "ISO 12647-2 Certified Standards" },
            { label: "Minimum Order (MOQ)", value: "500 copies" },
            { label: "Production Turnaround", value: "5-7 business days post proofing" },
            { label: "Eco Credentials", value: "FSC Chain of Custody Standard" },
          ],
        },
        body: `## Craftsmanship Highlights & Material Specs\n\nEvery edition of **${titleEn}** undergoes automated spectrophotometric color calibration and humidity-controlled binding.\n\n### Specifications\n- **Format**: Dimensions tailored to international standard specs across **${pageCount} pages**.\n- **Paper Stock**: Cover crafted from **${paperOptionsEn[optIndex].cover}**; inner leaves from **${paperOptionsEn[optIndex].inner}**.\n- **Surface Treatment**: Finished with **${finishEn[finishIndex]}** to resist fingerprints, scuffing, and UV discoloration.\n\n### Ideal Applications\nEngineered for multinational corporations, luxury automotive brands, art galleries, and tech leaders demanding pristine visual distinction.`,
        seo: {
          title: `${titleEn} Custom Printing & Manufacturing | Chengming`,
          description: `High-fidelity custom printing for ${titleEn}. Free color proofing and worldwide export shipping. ISO 12647-2 certified production.`,
          og_image: seedImg,
          no_index: false,
        },
      },
    })
  }

  return products
}

// 5. 生成函数：文章 (Articles - 50 items)
function generateArticles() {
  const articles = []
  const catSlugs = articleCategoriesData.map((c) => c.slug)

  const articleTitlesZh = [
    "2026全球纸浆大宗商品价格走势研判与四季度纸张采购策略",
    "UV上光与传统覆膜深度对比：环保政策与成本效益全面解析",
    "画册印刷书脊厚度计算公式与出血位防切字避坑指南",
    "ISO 12647-2 国际色彩标准在胶印车间的落地实践手册",
    "绿色低碳印刷倡议：大豆植物油墨与无水胶印技术全景扫描",
    "从 RGB 到 CMYK：跨色域图像分色转谱保真最佳操作流程",
    "纸张丝缕方向（纹路）对精装书刊翻折抗拉强度的决定性影响",
    "2026德国杜塞尔多夫德鲁巴 (Drupa) 国际印刷展前沿技术亮点速递",
    "全自动高速骑马钉联动线常见错帖、咬口歪斜故障排查与调校",
    "特种纸深压纹与烫金工艺在奢侈品画册中的复合应用解析",
    "数字印刷与传统胶印的盈亏平衡点（Break-Even Point）测算模型",
    "高光铜版纸与哑粉纸在色彩动态范围与阅读舒适度上的科学实测",
    "企业采购负责人必看：如何快速审核印刷供应商的打样与品控标准",
    "FSC 森林产销监管链认证对出口包装印刷企业的合规应对要点",
    "精装书圆脊与方脊造型在机械加工难度与审美意象上的对比探讨",
    "潘通 (Pantone) 专色油墨调配中的配方称量与联机分光测色容差",
    "热固型商业轮转印刷机烘箱温度曲线对纸张起翘波浪纹的调控",
    "视高迪 (Scodix) 工业级数字上光增效技术如何颠覆传统烫金版",
    "包装彩盒模切压痕中的弹胶条配比与纸板爆线防裂关键技巧",
    "诚铭印刷新一代海德堡速霸 XL 106 八色平张机正式投产剪彩纪实",
    "出版物跨页大图无缝拼接的装订拼版技术规范与误差控制",
    "如何根据印品页数与开本科学选择骑马钉、锁线胶装与PUR工艺",
    "外销印刷品海运集装箱防潮防霉除湿干燥剂投放计算标准",
    "金银卡纸逆向UV磨砂油墨印刷中的紫外固化能量与附着力测试",
    "企业画册封面触感膜（Soft-Touch）耐磨刮擦寿命加速老化实验",
  ]

  const articleTitlesEn = [
    "2026 Global Pulp Commodity Price Trends & Q4 Paper Purchasing Strategy",
    "Inline UV Coating vs. Traditional Film Lamination: Eco Policies & ROI",
    "Spine Thickness Calculation Formula and Bleed Margin Prepress Guide",
    "Implementing ISO 12647-2 Color Management on the Offset Pressroom Floor",
    "Green Printing Manifesto: Bio Soy Inks and Waterless Offset Innovation",
    "RGB to CMYK Conversion: Preserving Wide-Gamut Vibrancy Without Clipping",
    "How Paper Grain Direction Dictates Hardcover Binding Tensile Strength",
    "Drupa 2026 Düsseldorf: Breakthrough Innovations in Commercial Print Tech",
    "Automated Saddle Stitching: Troubleshooting Signature Jams and Skews",
    "Blind Embossing and Foil Stamping Synergy in Luxury Haute Couture Books",
    "Break-Even Analysis: Comparing Digital Presses with High-Speed Offset",
    "Gloss Artboard vs. Silk Matte: Comparative Dynamic Range Testing",
    "Procurement Director Handbook: Auditing Press Proofs and Tolerances",
    "Navigating FSC Chain of Custody Audits for Global Packaging Exporters",
    "Square Spine vs. Round Spine: Mechanical Complexity and Aesthetic Heritage",
    "Mastering Pantone Spot Inks: Formulation Weighing and Delta E Control",
    "Heatset Commercial Web Oven Temperature Balancing to Prevent Paper Waves",
    "Digital Embellishment Revolution: How Scodix UV Eliminates Metal Dies",
    "Folding Carton Die-Cutting: Preventing Score Cracking in Heavy Paperboards",
    "Commissioning the Heidelberg Speedmaster XL 106 8-Color Flagship at Chengming",
    "Double-Page Spread Alignment in Precision Bookbinding Layouts",
    "Selecting Saddle-Stitch, Smyth Sewn, or PUR for Diverse Page Counts",
    "Ocean Freight Container Anti-Humidity Packaging Standards for Print Exports",
    "Drip-Off Hybrid Granular UV Curing Energy Benchmarks on Metalized Boards",
    "Accelerated Aging Resistance Testing on Soft-Touch Velvet Matte Laminates",
  ]

  for (let i = 1; i <= 50; i++) {
    const padIndex = String(i).padStart(2, "0")
    const titleIndex = (i - 1) % articleTitlesZh.length
    const iteration = Math.floor((i - 1) / articleTitlesZh.length) + 1

    const titleZh = iteration > 1 ? `${articleTitlesZh[titleIndex]} (第${iteration}篇)` : articleTitlesZh[titleIndex]
    const titleEn = iteration > 1 ? `${articleTitlesEn[titleIndex]} (Part ${iteration})` : articleTitlesEn[titleIndex]

    const catIndex = (i - 1) % catSlugs.length
    const category = catSlugs[catIndex]

    // 生成递进的发布日期 (从 2025 年底到 2026 年底)
    const month = String(((i * 2) % 12) + 1).padStart(2, "0")
    const day = String(((i * 3) % 27) + 1).padStart(2, "0")
    const dateStr = `2026-${month}-${day}T10:30:00+08:00`
    const dateModStr = i % 3 === 0 ? `2026-${month}-${day}T16:45:00+08:00` : undefined

    const slugDate = `2026-${month}-${day}`
    const rawSlug = fakerEN_US.helpers.slugify(articleTitlesEn[titleIndex].toLowerCase().slice(0, 40))
    const fileSlug = `${slugDate}-${rawSlug}-${padIndex}`

    const seedCover = `https://picsum.photos/seed/cm-art-${i}/1200/800.webp`

    articles.push({
      fileName: `${fileSlug}.md`,
      category,
      date: dateStr,
      date_modified: dateModStr,
      author: ["诚铭印刷技术研究院", "供应链与纸业研究组", "色彩实验室", "诚铭编辑部"][i % 4],
      author_en: ["Chengming Tech Institute", "Supply Chain Research Group", "Color Lab", "Editorial Team"][i % 4],
      is_hot: i % 5 === 0,
      cover_image: seedCover,
      zh: {
        title: titleZh,
        description: `深入探讨${titleZh}中的技术要点、行业规范与实施建议，为出版印务主管与平面设计师提供实战指南。`,
        tags: ["印刷技术", "色彩管理", "工艺解析", "装订规范", "纸张行情"],
        cover_alt: `${titleZh} - 主题深度配图`,
        body: `## 核心议题导读\n\n在当今高速发展的高端商务出版与包装领域，${titleZh}已成为决定印品最终呈现水准与商业转化率的关键节点。无论是大型跨国企业画册还是艺术文创典籍，每一微米的偏差与油墨配比的微调都直接影响读者的开卷体验。\n\n### 关键技术维度解析\n\n1. **材料基础与物理耐受性**：原纸含水率与环境湿度的动态平衡是杜绝波浪翘曲的第一道防线。\n2. **色彩闭环再现系统**：采用 X-Rite 联机分光光度计全程监控印张实地密度与网点扩大率（TVI），确保整批印品前后一致。\n3. **装订结构力学保障**：严选高附着力抗老化的反应型粘合剂，耐候性跨越 -15℃ 至 60℃ 环境极限。\n\n> **专家建议**：对于超过 200P 的加厚艺术图册，务必在印前打样阶段进行实样试切，核算封面书脊精准包边富余量，避免量产时发生包边露白或切字安全事故。\n\n### 总结与展望\n持续的技术演进促使现代印刷从单纯的“油墨转移”升级为融合新材料、高精密机械与数智化控制的综合工程。诚铭印刷将持续为全球客户提供从印前校色到终极交付的闭环保障。`,
        seo: {
          title: `${titleZh} - 诚铭印刷专业指南`,
          description: `深度解析${titleZh}，包含实战参数、行业标准及工艺避坑要点。由诚铭印刷资深色彩与装订工程师编写。`,
          og_image: seedCover,
          no_index: false,
        },
      },
      en: {
        title: titleEn,
        description: `Comprehensive analysis covering ${titleEn}, delivering practical parameters and prepress advice for corporate directors and publishers.`,
        tags: ["Print Engineering", "Color Management", "Binding Standards", "Paper Market", "Prepress"],
        cover_alt: `${titleEn} - High Resolution Feature Graphic`,
        body: `## Executive Overview\n\nAcross modern high-end commercial publications and brand packaging, **${titleEn}** stands as a pivotal benchmark determining tactile luxury and brand perception. From corporate monographs to fine-art portfolios, micron-level accuracy dictates brand resonance.\n\n### Core Engineering Dimensions\n\n1. **Material Equilibrium**: Maintaining equilibrium between ambient relative humidity and paper moisture content prevents thermal paper curling.\n2. **Closed-Loop Spectrophotometry**: Automated inline X-Rite scanning calibrates solid ink densities and tone value increase (TVI) across continuous runs.\n3. **Binding Structural Mechanics**: Formulating polyurethane adhesives engineered to withstand thermal fluctuations from -15°C to 60°C.\n\n> **Prepress Tip**: When designing publications exceeding 200 pages, request an unprinted mock-up dummy to verify the exact spine thickness and gutter margin clearance before outputting plates.\n\n### Conclusion\nModern commercial printing has transcended simple ink deposition into a sophisticated convergence of materials science and robotic automation. Chengming Printing stands committed to delivering certified fidelity worldwide.`,
        seo: {
          title: `${titleEn} | Chengming Printing Tech Guide`,
          description: `Expert insights into ${titleEn}. Practical specifications, workflow tips, and ISO compliance standards from Chengming master pressmen.`,
          og_image: seedCover,
          no_index: false,
        },
      },
    })
  }

  return articles
}

// 主执行入口

// 8. 独立普通页面与动态组件演示数据 (Pages with Dynamic Blocks)
const pagesSeedData = [
  {
    slug: "home",
    zh: {
      title: "诚铭印刷 · 工业级精装画册与高端包装定制工厂",
      description: "20 余年精工智印，德国海德堡八色胶印与瑞士马天尼全自动装订，提供一站式高端印刷定制。",
      blocks: [
        {
          type: "hero_section",
          title: "精工智印 · 毫厘质感 · 全球交付",
          subtitle: "专注高品质精装画册、无线胶装画册、高端包装礼盒与商务定制，配备德国海德堡速霸对开八色胶印机与瑞士马天尼全自动联动线。",
          badge: "ISO 12647-2 国际色彩认证工厂",
          cta_text: "申请免费打样 / 报价",
          cta_link: "/contact",
          secondary_cta_text: "探索车间先进设备",
          secondary_cta_link: "/machines",
          image: "https://picsum.photos/seed/page-home-hero/1920/1080.webp",
          video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        },
        {
          type: "features_grid",
          section_title: "为什么全球知名品牌信赖诚铭印刷",
          section_subtitle: "从印前数字化分色管理到印后自动化精装成型，全链路闭环保障工业级品质",
          items: [
            {
              title: "德国海德堡八色旗舰机组",
              description: "支持双面 8 色一次完成并联线上光干燥，最高时速达 18,000 张，实现深色满版无墨杠。",
              icon: "Printer",
            },
            {
              title: "微米级闭环分光测色",
              description: "在线光学密度扫描校准，将整个生产过程的色彩偏差严格控制在 Delta E < 1.5 极窄阈值。",
              icon: "ShieldCheck",
            },
            {
              title: "瑞士马天尼全自动胶装线",
              description: "全自动配页、锁线、PUR 强力上胶与三面切书一气呵成，书脊方正挺括，翻阅 180 度平摊无压力。",
              icon: "Factory",
            },
            {
              title: "绿色低碳与 FSC 森林认证",
              description: "严格执行无醇大豆环保油墨与 FSC 产销监管链认证，支持欧美各主流市场的环保合规出口。",
              icon: "Sparkles",
            },
          ],
        },
        {
          type: "stats_counter",
          section_title: "数智化先进制造核心硬核实力",
          section_subtitle: "坚实的技术与产能底座，从容应对大宗订单与极速交付",
          items: [
            { number: "20", suffix: "+", label: "年专注高端印刷制造", description: "深厚工艺与技术底蕴" },
            { number: "35000", suffix: "㎡", label: "现代化恒温恒湿车间", description: "国家标准工业示范基地" },
            { number: "18000", suffix: "张/时", label: "对开胶印最高车速", description: "海德堡速霸工业级产能" },
            { number: "100", suffix: "%", label: "出厂前全流程抽检合格率", description: "全检质控与溯源体系" },
          ],
        },
        {
          type: "process_steps",
          section_title: "专业严谨的定制印刷服务流程",
          section_subtitle: "从需求沟通到全球托盘配送，全程数字化透明可追踪",
          items: [
            { step_number: "01", title: "印务对接与工艺选型", description: "资深印务工程师 1 对 1 针对开本、特种纸张、装订方式与表面增效提供最优方案。" },
            { step_number: "02", title: "文件预检与数码打样", description: "免费提供高保真数码色彩样册与白样结构模型，确认纸张厚度与开本手感。" },
            { step_number: "03", title: "机台校色与大货生产", description: "全数字化数据传输与在线分光测色，每 500 印张严格抽检比对标准签样。" },
            { step_number: "04", title: "印后精装与全球配送", description: "全自动联动线成型裁切，真空热缩防潮打包，支持全国直达专车与集装箱海运出口。" },
          ],
        },
        {
          type: "cta_banner",
          title: "开启您的高品质精装画册与包装定制之旅",
          description: "即刻联系诚铭印刷工程师，免费领取特种纸与工艺样册大礼包，最快 2 小时出具详尽工程报价。",
          button_text: "立即申请免费打样",
          button_url: "/contact",
          background_image: "https://picsum.photos/seed/page-home-cta/1920/600.webp",
        },
      ],
      seo: {
        title: "诚铭印刷官网 · 工业级精装画册与高端包装定制源头工厂",
        description: "佛山市诚铭印刷有限公司专注高端精装画册、杂志、包装礼盒与商务印刷定制，配备德国海德堡八色胶印机与瑞士马天尼胶装线。",
        og_image: "https://picsum.photos/seed/page-home-hero/1200/630.webp",
        no_index: false,
      },
      body: "诚铭印刷扎根大湾区先进制造业基地，以国际一流设备与卓越品质服务全球品牌客户。",
    },
    en: {
      title: "Chengming Printing · High-End Hardcover Books & Packaging Manufacturing",
      description: "20+ years of precision printing expertise, equipped with Heidelberg 8-color presses and Muller Martini automated binding lines.",
      blocks: [
        {
          type: "hero_section",
          title: "Precision Engineering · Tactile Luxury · Global Delivery",
          subtitle: "Dedicated to premium hardcover books, perfect-bound catalogs, luxury packaging boxes, and bespoke commercial print collateral.",
          badge: "ISO 12647-2 Certified Printing Facility",
          cta_text: "Request a Free Proof / Quote",
          cta_link: "/contact",
          secondary_cta_text: "Explore Pressroom Machinery",
          secondary_cta_link: "/machines",
          image: "https://picsum.photos/seed/page-home-hero/1920/1080.webp",
          video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        },
        {
          type: "features_grid",
          section_title: "Why Global Brands Partner with Chengming",
          section_subtitle: "End-to-end closed-loop quality management from digital prepress calibration to automated case binding.",
          items: [
            {
              title: "Heidelberg 8-Color Flagship Presses",
              description: "Simultaneous 8-color double-sided printing with inline aqueous/UV coating running at 18,000 sph.",
              icon: "Printer",
            },
            {
              title: "Closed-Loop Spectrophotometry",
              description: "Inline dynamic impression and density compensation maintaining Delta E < 1.5 across large runs.",
              icon: "ShieldCheck",
            },
            {
              title: "Muller Martini Automated Binding",
              description: "Integrated gathering, PUR adhesive binding, and three-knife trimming for crisp, durable spines.",
              icon: "Factory",
            },
            {
              title: "Sustainable & FSC Certified",
              description: "Soy-based eco inks and certified paper chain-of-custody matching strict international environmental regulations.",
              icon: "Sparkles",
            },
          ],
        },
        {
          type: "stats_counter",
          section_title: "Smart Pressroom Operational Capacity",
          section_subtitle: "A solid technological and capacity foundation designed for volume and high-speed delivery.",
          items: [
            { number: "20", suffix: "+", label: "Years in High-End Manufacturing", description: "Deep Craftsmanship Heritage" },
            { number: "35000", suffix: "sqm", label: "Climate-Controlled Facility", description: "State-of-the-Art Industrial Park" },
            { number: "18000", suffix: "sph", label: "Maximum Sheetfed Offset Speed", description: "High-Volume Heidelberg Output" },
            { number: "100", suffix: "%", label: "Pre-Shipment Inspection Compliance", description: "Full Protocol Quality Assurance" },
          ],
        },
        {
          type: "process_steps",
          section_title: "Streamlined Custom Printing Protocol",
          section_subtitle: "From engineering consultation to global container logistics, fully transparent and trackable.",
          items: [
            { step_number: "01", title: "Consultation & Material Selection", description: "Dedicated technical consultants help optimize page formats, paper stock, and specialty finishes." },
            { step_number: "02", title: "Prepress Audit & Digital Proofing", description: "Free high-fidelity contract color proofs and blank dummy models to confirm tactile feel." },
            { step_number: "03", title: "Automated Printing & Color Audit", description: "Computerized ink zone control with regular spectrophotometric audits every 500 sheets." },
            { step_number: "04", title: "Finishing, Packaging & Logistics", description: "Automated line trimming, moisture-proof shrink-wrap, and global ocean freight dispatch." },
          ],
        },
        {
          type: "cta_banner",
          title: "Ready to Elevate Your Next Publication Project?",
          description: "Connect with our print specialists today for free sample packs and comprehensive engineering estimates within 2 hours.",
          button_text: "Request a Free Sample",
          button_url: "/contact",
          background_image: "https://picsum.photos/seed/page-home-cta/1920/600.webp",
        },
      ],
      seo: {
        title: "Chengming Printing | High-End Hardcover Books & Packaging Manufacturing",
        description: "Foshan Chengming Printing specializes in high-fidelity hardcover books, perfect-bound catalogs, luxury rigid packaging boxes and global commercial printing.",
        og_image: "https://picsum.photos/seed/page-home-hero/1200/630.webp",
        no_index: false,
      },
      body: "Serving international publishers, automotive leaders, and luxury institutions with world-class printing engineering.",
    },
  },
  {
    slug: "about-us",
    zh: {
      title: "关于诚铭 · 20 载印艺匠心与数智未来",
      description: "诚铭印刷立足大湾区先进制造集群，以国际一流设备与严谨质量管理体系服务全球品牌客户。",
      blocks: [
        {
          type: "hero_section",
          title: "专注印艺匠心 · 打造数智印刷新标杆",
          subtitle: "自 2004 年创立以来，诚铭印刷始终深耕高精工艺画册与高端精品包装领域，成为珠三角领先的综合印艺解决方案提供商。",
          badge: "国家高新技术企业 · ISO 9001 认证",
          cta_text: "预约实地参观车间",
          cta_link: "/contact",
          image: "https://picsum.photos/seed/page-about-hero/1920/1080.webp",
        },
        {
          type: "rich_text",
          section_title: "源于匠心，精于科技",
          content: `佛山市诚铭印刷有限公司坐落于佛山市南海区现代工业园区，拥有超过 35,000 平方米的恒温恒湿现代化厂房。\n\n我们深知每一份印品都是品牌形象的重要载体。为此，诚铭持续投入巨资引进德国海德堡（Heidelberg）、德国曼罗兰（Manroland）、瑞士马天尼（Muller Martini）等世界顶级印刷与后道加工设备，建立起从印前色彩数码打样、微米级胶印、特种增效（烫金/击凸/局部UV）到全自动精装胶订的完整智能生产线。\n\n目前，公司产品远销欧美、东南亚、中东及港澳台等 30 多个国家和地区，赢得了包括故宫文创、大疆创新、梅赛德斯-奔驰等众多顶级机构与企业的长期信赖。`,
          image: "https://picsum.photos/seed/page-about-factory/1200/800.webp",
          image_position: "right",
        },
        {
          type: "gallery_showcase",
          section_title: "数智化无尘恒温车间全景实拍",
          section_subtitle: "严格执行 5S 现场管理与环境控制，确保纸张含水率与油墨附着力处于最佳状态",
          images: [
            { image: "https://picsum.photos/seed/page-about-g1/1200/800.webp", alt: "海德堡速霸对开八色胶印机作业现场", caption: "高速对开平张印刷区" },
            { image: "https://picsum.photos/seed/page-about-g2/1200/800.webp", alt: "瑞士马天尼全自动胶装联动线", caption: "自动化高速装订车间" },
            { image: "https://picsum.photos/seed/page-about-g3/1200/800.webp", alt: "印前色彩控制中心与标准光源看样室", caption: "D50/D65 标准色控中心" },
          ],
        },
        {
          type: "faq_accordion",
          section_title: "关于诚铭工厂与生产合作的常见解答",
          section_subtitle: "解答关于定制起订量、生产周期及验厂相关的疑问",
          items: [
            {
              question: "定制画册与包装的起订量 (MOQ) 是多少？",
              answer: "我们的常规批量起订量为 500 本/套起。对于前期概念研发与市场打样，我们提供数码打样快速打样服务，支持单本交付实物样品。",
            },
            {
              question: "大宗订单的标准交付周期一般是几天？",
              answer: "在签样确认后，常规平装书刊 3-5 个工作日可发货；工艺复杂的硬壳精装画册与精品天地盖礼盒通常在 5-7 个工作日内完成交付。",
            },
            {
              question: "是否支持客户指派工程师到车间现场看色跟单？",
              answer: "非常欢迎！我们设有独立的客户看色接待室与色彩质检台，支持机长现场按照您的要求针对特定专色微调墨量，直至完全满意再开启大货生产。",
            },
          ],
        },
        {
          type: "cta_banner",
          title: "诚挚邀请您莅临诚铭车间实地考察与看样",
          description: "我们随时恭候您的到来，带您近距离观摩工业级高速胶印与全自动装订生产全流程。",
          button_text: "预约车间实地看机",
          button_url: "/contact",
          background_image: "https://picsum.photos/seed/page-about-cta/1920/600.webp",
        },
      ],
      seo: {
        title: "关于诚铭 · 20 载印艺匠心与数智印刷示范基地",
        description: "了解佛山市诚铭印刷有限公司发展历程、车间实力、海德堡设备配置与全球品牌服务经验。",
        og_image: "https://picsum.photos/seed/page-about-hero/1200/630.webp",
        no_index: false,
      },
      body: "佛山市诚铭印刷有限公司以工匠精神铸就每一本精品画册。",
    },
    en: {
      title: "About Chengming · 20 Years of Craftsmanship & Smart Printing",
      description: "Based in the Greater Bay Area manufacturing hub, serving global brands with world-class machinery and rigorous quality protocols.",
      blocks: [
        {
          type: "hero_section",
          title: "Dedicated to Craftsmanship · Setting the Benchmark for Smart Printing",
          subtitle: "Since 2004, Chengming Printing has specialized in fine-art publications and luxury packaging, recognized as a leading provider across South China.",
          badge: "High-Tech Enterprise · ISO 9001 Certified",
          cta_text: "Schedule a Plant Tour",
          cta_link: "/contact",
          image: "https://picsum.photos/seed/page-about-hero/1920/1080.webp",
        },
        {
          type: "rich_text",
          section_title: "Rooted in Craft, Driven by Technology",
          content: `Foshan Chengming Printing Co., Ltd. operates across a 35,000-square-meter modern, climate-controlled facility in Nanhai, Foshan.\n\nUnderstanding that every print asset defines brand identity, Chengming continually invests in world-class equipment from Heidelberg, Manroland, and Muller Martini. We offer an integrated, intelligent production workflow from digital prepress color calibration to multi-color offset, automated case binding, and luxury finishing.\n\nOur publications are exported to over 30 countries and regions worldwide, earning the sustained trust of organizations like the Palace Museum, DJI Innovations, and Mercedes-Benz.`,
          image: "https://picsum.photos/seed/page-about-factory/1200/800.webp",
          image_position: "right",
        },
        {
          type: "gallery_showcase",
          section_title: "Smart Pressroom Facility Panorama",
          section_subtitle: "Strict 5S operational discipline and environmental control ensuring optimal paper moisture and ink transfer.",
          images: [
            { image: "https://picsum.photos/seed/page-about-g1/1200/800.webp", alt: "Heidelberg Speedmaster 8-Color Offset Line", caption: "High-Speed Sheetfed Offset Zone" },
            { image: "https://picsum.photos/seed/page-about-g2/1200/800.webp", alt: "Muller Martini Automated Binding Line", caption: "Automated Binding & Finishing Hub" },
            { image: "https://picsum.photos/seed/page-about-g3/1200/800.webp", alt: "Color QA Center with D50/D65 Viewing Booths", caption: "D50/D65 Standard Viewing Lab" },
          ],
        },
        {
          type: "faq_accordion",
          section_title: "Frequently Asked Questions About Production & Collaboration",
          section_subtitle: "Key information regarding minimum order quantities, turnarounds, and plant audits.",
          items: [
            {
              question: "What is the Minimum Order Quantity (MOQ)?",
              answer: "Our standard production run starts at 500 copies. For initial prototyping, digital proofing services allow single-copy physical dummies.",
            },
            {
              question: "What is the standard production turnaround time?",
              answer: "Following contract proof sign-off, softcover catalogs typically dispatch within 3-5 business days; complex case-bound books take 5-7 business days.",
            },
            {
              question: "Can clients send technical representatives for on-site press checks?",
              answer: "Absolutely! We maintain dedicated client observation suites and standardized viewing booths, enabling live press adjustments until exact satisfaction.",
            },
          ],
        },
        {
          type: "cta_banner",
          title: "We Warmly Welcome You for an On-Site Factory Tour",
          description: "Experience our high-speed offset lines, precision binding facilities, and craftsmanship up close.",
          button_text: "Book a Factory Visit",
          button_url: "/contact",
          background_image: "https://picsum.photos/seed/page-about-cta/1920/600.webp",
        },
      ],
      seo: {
        title: "About Chengming · 20 Years of Craftsmanship & Printing Facility",
        description: "Discover Chengming Printing's company history, pressroom capabilities, Heidelberg equipment, and global export expertise.",
        og_image: "https://picsum.photos/seed/page-about-hero/1200/630.webp",
        no_index: false,
      },
      body: "Chengming Printing delivers uncompromised excellence in every volume produced.",
    },
  },
  {
    slug: "contact",
    zh: {
      title: "联系我们 · 诚铭印刷全球业务联络与打样咨询",
      description: "联系诚铭印刷资深印艺顾问，获取即时工程报价与免费样册大礼包。",
      blocks: [
        {
          type: "hero_section",
          title: "联系诚铭 · 开启卓越印制合作",
          subtitle: "无论您需要大宗书籍画册印制还是精品包装打样，我们的工程师团队随时为您提供专业解答与全流程支持。",
          badge: "24 小时极速响应",
          cta_text: "拨打客服热线",
          cta_link: "tel:+8675788886666",
          image: "https://picsum.photos/seed/page-contact-hero/1920/1080.webp",
        },
        {
          type: "rich_text",
          section_title: "全球联络网点与现代化厂区",
          content: `- **工厂地址**：广东省佛山市南海区诚铭现代印刷工业园 1-3 号厂区\n- **业务咨询电话**：+86 (757) 8888-6666\n- **商务洽谈邮箱**：contact@chengmingprint.com\n- **工作时间**：周一至周六 08:30 - 18:00 (GMT+8)\n\n园区紧邻广佛高速与广州绕城高速，依托广州南沙港与深圳盐田港，实现全球集装箱托盘海运与国内极速物流直达。`,
          image: "https://picsum.photos/seed/page-contact-map/1200/800.webp",
          image_position: "left",
        },
        {
          type: "faq_accordion",
          section_title: "客户打样与合作咨询须知",
          section_subtitle: "关于样册寄送与文件规范的快速参考",
          items: [
            {
              question: "如何申请免费样品画册大礼包？",
              answer: "只需通过本页面表格或致电我们客服，留下收件地址与意向印刷品类，我们将免费为您寄送包含铜版纸、超感特种纸与多种烫金工艺的实物样品盒。",
            },
            {
              question: "印刷设计源文件应满足什么要求？",
              answer: "建议提供 PDF/X-1a 或 PDF/X-4 标准格式，分辨率 300 DPI 以上，四周预留 3mm 出血位，并将所有文字转曲或嵌入字体。",
            },
          ],
        },
      ],
      seo: {
        title: "联系诚铭印刷 · 申请免费打样与工程报价",
        description: "联系佛山市诚铭印刷有限公司，获取定制画册、礼盒包装报价与免费样品寄送服务。",
        og_image: "https://picsum.photos/seed/page-contact-hero/1200/630.webp",
        no_index: false,
      },
      body: "我们期待与您携手打造令人惊艳的印刷传世之作。",
    },
    en: {
      title: "Contact Us · Chengming Printing Global Inquiries & Sample Requests",
      description: "Connect with Chengming Printing specialists for instant engineering quotes and free publication sample packs.",
      blocks: [
        {
          type: "hero_section",
          title: "Get in Touch · Start Your Next Print Project",
          subtitle: "Whether you need high-volume publication printing or prototype packaging, our engineering consultants are ready to assist.",
          badge: "24-Hour Rapid Response",
          cta_text: "Call Support Line",
          cta_link: "tel:+8675788886666",
          image: "https://picsum.photos/seed/page-contact-hero/1920/1080.webp",
        },
        {
          type: "rich_text",
          section_title: "Headquarters & Global Dispatch Hub",
          content: `- **Plant Address**: Plant 1-3, Chengming Modern Industrial Printing Park, Nanhai, Foshan, Guangdong, China\n- **Business Inquiries**: +86 (757) 8888-6666\n- **Email Contact**: contact@chengmingprint.com\n- **Office Hours**: Monday to Saturday, 08:30 - 18:00 (GMT+8)\n\nPositioned with immediate access to Shenzhen Yantian and Guangzhou Nansha ports for expedited worldwide ocean freight container dispatches.`,
          image: "https://picsum.photos/seed/page-contact-map/1200/800.webp",
          image_position: "left",
        },
        {
          type: "faq_accordion",
          section_title: "Sample Request & Artwork Submission Guidelines",
          section_subtitle: "Essential details regarding physical proofing and digital prepress requirements.",
          items: [
            {
              question: "How do I request a complimentary sample kit?",
              answer: "Simply submit your mailing address and print requirements via phone or email, and we will dispatch a sample kit featuring tactile artboards and specialty foil finishes.",
            },
            {
              question: "What specifications must digital artwork files follow?",
              answer: "We recommend PDF/X-1a or PDF/X-4 format at 300 DPI resolution, with 3mm outer bleeds on all edges and all typography converted to outlines.",
            },
          ],
        },
      ],
      seo: {
        title: "Contact Chengming Printing | Sample Request & Custom Estimates",
        description: "Get in touch with Foshan Chengming Printing Co., Ltd. for book and packaging manufacturing inquiries and worldwide shipping.",
        og_image: "https://picsum.photos/seed/page-contact-hero/1200/630.webp",
        no_index: false,
      },
      body: "We look forward to creating exceptional print publications with you.",
    },
  },
  {
    slug: "privacy",
    zh: {
      title: "隐私政策 · 佛山市诚铭印刷有限公司",
      description: "诚铭印刷高度重视您的个人隐私与商业机密保护。本隐私政策阐明了我们如何收集、使用、存储及保护您的信息。",
      blocks: [
        {
          type: "hero_section",
          title: "隐私政策与数据保密承诺",
          subtitle: "我们深知商业文件、设计原稿与客户资料的机密性。诚铭印刷严格恪守国际数据安全合规标准，全面守护您的知识产权与商业机密。",
          badge: "合规与数据安全保障",
          image: "https://picsum.photos/seed/page-privacy-hero/1920/1080.webp",
        },
      ],
      seo: {
        title: "隐私政策与保密协议 · 诚铭印刷官网",
        description: "了解佛山市诚铭印刷有限公司如何收集、使用和保护您的客户资料、印刷设计原稿及个人数据。",
        og_image: "https://picsum.photos/seed/page-privacy-hero/1200/630.webp",
        no_index: false,
      },
      body: `## 1. 信息收集范围

在您使用诚铭印刷官方网站申请打样、索取报价、上传工程设计文件或与我们的技术团队联络时，我们可能收集以下必要信息：
- **联络信息**：您的姓名、电子邮箱、联系电话、所在企业名称及收货/验厂地址；
- **印品设计资产**：您提交用于印前工程预检的 PDF、AI、CDR 等设计图稿与版权资产；
- **网站技术数据**：匿名化的访问日志、IP 地址、浏览器类型与语言偏好，用于优化网站体验。

## 2. 信息使用目的

我们收集上述信息仅用于以下合法商业目的：
- 评估工程印刷工艺可行性、精准核算阶梯报价并寄送实物纸样与白样模型；
- 履行印刷生产合同、跟进机台打样看色进度及安排国际集装箱或国内物流配送；
- 遵循相关法律法规向海关提供出口通关与货物申报必要凭证；
- 改善本网站交互体验及向您发送关于设备升级或材料价格波动的定期行业资讯（您可随时退订）。

## 3. 商业图稿与机密资产严格保密承诺

针对客户提交的所有图书书号、设计原稿、商业秘密与品牌包装结构图，诚铭印刷郑重承诺：
- **签署保密协议（NDA）**：支持在项目启动前签订具有法律效力的双语商业保密协议；
- **闭环局域网存管**：所有印前设计文件仅保存在工厂隔离内部局域网，严禁未经授权外传；
- **残次与废品彻底销毁**：印刷调机、校色过程中产生的废张及退样版材，均由专人统一粉碎销毁，绝不流入二手市场。

## 4. 信息的共享与披露

除下列情形外，我们绝不会向任何第三方出售、转让或披露您的个人数据与商业机密：
- 获得您明确的事先书面授权；
- 为完成大宗订单交付所必需的第三方合规承运商（如顺德港货运代理、中远海运等国际船务公司）；
- 依据司法机关或法律法规的强制性合规披露要求。

## 5. 数据安全与权利行使

我们采用业界标准的 SSL/TLS 传输加密与加密存储机制保护您的数据安全。您拥有随时查阅、更正、要求删除您个人信息的法定权利。如有任何疑问或隐私诉求，请随时联络：
- **隐私保护专员邮箱**：privacy@chengmingprint.com
- **服务监督专线**：+86 (757) 8888-6666`,
    },
    en: {
      title: "Privacy Policy · Foshan Chengming Printing Co., Ltd.",
      description: "Chengming Printing takes your confidentiality and privacy seriously. This policy details our data protection principles and prepress confidentiality commitments.",
      blocks: [
        {
          type: "hero_section",
          title: "Privacy Policy & Artwork Confidentiality",
          subtitle: "We understand that digital manuscripts, proprietary packaging designs, and client contact information represent valuable intellectual assets.",
          badge: "Data Protection & IP Safeguard",
          image: "https://picsum.photos/seed/page-privacy-hero/1920/1080.webp",
        },
      ],
      seo: {
        title: "Privacy Policy | Chengming Printing",
        description: "Learn how Foshan Chengming Printing Co., Ltd. protects client contact information, digital artwork, and proprietary brand designs.",
        og_image: "https://picsum.photos/seed/page-privacy-hero/1200/630.webp",
        no_index: false,
      },
      body: `## 1. Information We Collect

When you visit our website, request quotes, order sample mockups, or submit artwork for prepress assessment, we may collect:
- **Contact Details**: Name, corporate email address, telephone number, business entity name, and physical delivery address.
- **Production Files**: Digital vector assets, PDF/X manuscripts, and packaging dielines provided for color preflighting.
- **Technical Telemetry**: Aggregated server access logs, browser configurations, and language headers to enhance website accessibility.

## 2. How We Utilize Your Data

All data provided is strictly employed for legitimate commercial printing and manufacturing purposes:
- Assessing technical feasibility, calculating tiered manufacturing costs, and dispatching paper dummy proofs.
- Executing purchase orders, scheduling press runs, and arranging international freight container consignments.
- Fulfilling export customs compliance documentation and bilateral trade certifications.
- Sending technical print bulletins and seasonal paper market updates (opt-out available at any time).

## 3. Strict Prepress Confidentiality & Non-Disclosure (NDA)

For all proprietary manuscripts, unpublished book titles, and luxury packaging engineering drawings:
- **NDA Conformance**: We readily execute bilateral Non-Disclosure Agreements prior to receiving production artwork.
- **Air-Gapped Workstations**: Digital files are stored exclusively on secure local servers within our color management lab.
- **Secure Destruction**: Setup scrap sheets, trimming waste, and CTP aluminum plates are routinely recycled or shredded under strict supervisor control.

## 4. Third-Party Disclosures

We never sell, rent, or trade your corporate information to external marketers. Information is disclosed solely under the following conditions:
- When explicitly authorized by your organization.
- To certified logistics carriers (e.g., COSCO, Maersk, DHL) solely for freight delivery fulfillment.
- In compliance with lawful judicial subpoenas or international export regulations.

## 5. Security & Your Legal Rights

All digital transmissions across our platform are secured with modern TLS encryption. You retain the right to inspect, rectify, or request the deletion of your personal records. For inquiries:
- **Data Protection Officer**: privacy@chengmingprint.com
- **Corporate Hotline**: +86 (757) 8888-6666`,
    },
  },
  {
    slug: "terms",
    zh: {
      title: "服务条款 · 佛山市诚铭印刷有限公司",
      description: "诚铭印刷定制印务服务条款与业务准则，包含文件规范、色彩验收标准、打样签样流程、生产周期与交付约定。",
      blocks: [
        {
          type: "hero_section",
          title: "服务条款与定制印务约定",
          subtitle: "本条款明确了定制印刷合作中的技术规范、签样准则、色彩验收公差与交货保障，保障双方商业合作顺畅高效。",
          badge: "工业制造与合作规范",
          image: "https://picsum.photos/seed/page-terms-hero/1920/1080.webp",
        },
      ],
      seo: {
        title: "服务条款与业务合作准则 · 诚铭印刷官网",
        description: "查阅佛山市诚铭印刷有限公司定制书刊画册与包装礼盒的技术规范、色差标准、起印量及交期质保条款。",
        og_image: "https://picsum.photos/seed/page-terms-hero/1200/630.webp",
        no_index: false,
      },
      body: `## 1. 条款适用范围

本服务条款适用于您与佛山市诚铭印刷有限公司（以下简称“诚铭印刷”或“我司”）之间关于书刊画册、商业样本、精装礼盒、特种纸印件等所有定制制造与配套服务。下单即代表您已充分理解并同意遵守本约定。

## 2. 客户供稿与印前技术规范

为确保最佳印制还原度，客户应遵循以下文件技术规范提供稿件：
- **格式与色彩模式**：推荐提交 PDF/X-1a 或 PDF/X-4 矢量文件；所有图文必须预先转换为 CMYK 色彩模式，避免 RGB 自动转换产生色彩偏差；
- **出血位与出血安全线**：所有页面四边必须预留不少于 3mm 的外出血位，正文重要文字与标志距离裁切线应大于 5mm；
- **图像分辨率**：位图图像分辨率在实际印刷尺寸下不得低于 300 DPI；
- **文字转曲**：所有矢量格式（AI/CDR/PDF）中的文字必须全部转为轮廓曲线，避免字体缺失导致排版跑位。

## 3. 数码打样与签样确认流程

定制印刷严格执行“先签样、后量产”原则：
- 我司提供基于高保真爱普生（Epson）数码打样机输出的数码色彩样册，或基于实际机台生产的上机数码样；
- 签样一旦经客户书面或邮件盖章确认，即作为最终大货验收的法定标准；
- 生产过程中若客户临时提出变更设计稿或调整开本工艺，因此产生的重新出片、改版及机台延误费用由责任方承担。

## 4. 色彩公差与质量验收标准

印刷系复杂的物理与化学还原过程，受纸张吸墨性、环境湿度及特种涂层影响：
- **色彩还原标准**：大货生产严格遵照 ISO 12647-2 国际色彩认证标准，实地密度偏差控制在行业允许公差范围内（主观视觉色彩与签样相似度达 95% 以上，色差值 Delta E ≤ 2.5）；
- **异议受理期限**：客户收到大货后，应在 7 个工作日内完成抽检清点；如对数量或印刷装订质量存在异议，应在此期限内提交书面异议报告与实物照片。

## 5. 交货周期与不可抗力

- 常规批量订单的生产周期自最终签样确认及预付款到账之日起计算；
- 若因不可抗力因素（如极端台风、海运港口封锁、全国性法定能源配额管制等）导致交期延误，双方应友好协商顺延交付日期并尽力减小损失。

## 6. 知识产权与合法性声明

客户必须保证其委托印制的内容拥有合法合规的出版物许可证、商标授权或完整版权，不得含有侵犯第三方合法权益或违背国家法律法规的图文信息。因稿件内容合法性产生的所有法律纠纷均由委托方独立承担。`,
    },
    en: {
      title: "Terms of Service · Foshan Chengming Printing Co., Ltd.",
      description: "Manufacturing standards, prepress specifications, color tolerances, and delivery terms for custom print projects with Chengming Printing.",
      blocks: [
        {
          type: "hero_section",
          title: "Terms of Service & Manufacturing Agreement",
          subtitle: "Clear technical standards, proof sign-off protocols, ISO color tolerances, and shipping warranties for seamless commercial partnerships.",
          badge: "Manufacturing & Quality Standards",
          image: "https://picsum.photos/seed/page-terms-hero/1920/1080.webp",
        },
      ],
      seo: {
        title: "Terms of Service | Chengming Printing Custom Manufacturing",
        description: "Review custom book, catalog, and packaging print specifications, color fidelity thresholds, and shipping policies from Chengming Printing.",
        og_image: "https://picsum.photos/seed/page-terms-hero/1200/630.webp",
        no_index: false,
      },
      body: `## 1. Scope of Agreement

These Terms of Service govern all custom print manufacturing, binding, prepress prototyping, and packaging engineering services provided by Foshan Chengming Printing Co., Ltd. ("Chengming Printing") to global corporate clients. Placing a purchase order constitutes acceptance of these conditions.

## 2. Artwork File Requirements & Prepress Standards

To ensure optimal print fidelity, all client-supplied files must adhere to the following prepress parameters:
- **Format & Color Space**: High-resolution PDF/X-1a or PDF/X-4 files formatted strictly in CMYK color space. RGB raster files are subject to automated gamut mapping.
- **Bleed Margins**: A minimum outer bleed of 3mm (0.125 inches) is required on all trims. Live typography and crucial brand marks must sit at least 5mm clear of the trim line.
- **Image Resolution**: Continuous-tone raster imagery must possess at least 300 DPI at 100% final output dimension.
- **Font Outlines**: All typography across vector layouts must be converted to curves/outlines prior to transmission.

## 3. Proofing & Sign-Off Protocol

Custom publication and packaging orders operate strictly on an approved sign-off foundation:
- Chengming Printing provides calibrated contract digital proofs or structural blank mockups prior to plate imaging.
- Written approval (via digital sign-off or physical signed specimen) serves as the definitive manufacturing benchmark for mass runs.
- Mid-production changes requested after plate exposure incur associated CTP re-imaging and press downtime charges.

## 4. Color Tolerance & Quality Acceptance Standards

Offset lithography involves complex fluid and substrate interactions:
- **ISO Conformance**: Mass production is calibrated to ISO 12647-2 standards. Permissible solid ink density variations are maintained within a strict Delta E threshold (Delta E ≤ 2.5 against signed proofs).
- **Inspection Period**: Consignments must be inspected within seven (7) business days following receipt. Any discrepancies regarding quantities or manufacturing flaws must be registered in writing with photographic documentation.

## 5. Production Timelines & Force Majeure

- Production lead times commence upon receipt of signed proof confirmation and required project deposit.
- Delays resulting from certified Force Majeure events (such as severe oceanic weather, port congestion, or power rationing) warrant mutual schedule extensions without punitive damages.

## 6. Intellectual Property & Indemnification

The ordering party warrants that all manuscripts, photographic assets, and trademarked logos submitted are fully authorized for reproduction under applicable international copyright and trademark laws. Clients agree to indemnify Chengming Printing against third-party infringement claims.`,
    },
  },
]

const helpCategoriesData = [
  {
    slug: "prepress-standards",
    weight: 10,
    icon: "FileCheck",
    zh: {
      title: "文件规范与印前须知",
      description: "设计稿件出血位、色彩模式 CMYK 转换、字体转曲与分辨率要求指引。",
      body: "规范的印前文件是确保印刷高保真呈现的首要前提。本栏目提供详尽的标准说明与常见文件避坑指南。",
    },
    en: {
      title: "Artwork Preparation & Prepress Standards",
      description: "Guidelines on bleed margins, CMYK color space conversion, font outlining, and image resolution.",
      body: "Proper prepress file preparation is vital for ensuring high-fidelity print reproduction without delays.",
    },
  },
  {
    slug: "paper-finishing",
    weight: 20,
    icon: "Layers",
    zh: {
      title: "纸张材质与工艺常识",
      description: "铜版纸、特种纸、触感膜、烫金浮雕及装订方式选型参考。",
      body: "深入解读各类纸张质感、克重厚度关系以及 UV、烫金、凹凸等印后工艺的最佳搭配建议。",
    },
    en: {
      title: "Paper Stock & Finishing Guide",
      description: "Artboard, specialty textures, soft-touch laminations, hot stamping, and binding methods.",
      body: "Detailed technical comparison of paper stocks, GSM ratings, and post-press embellishments for luxury presentation.",
    },
  },
  {
    slug: "ordering-proofing",
    weight: 30,
    icon: "Clock",
    zh: {
      title: "打样周期与定制流程",
      description: "起订量（MOQ）、数码打样、机台色彩实样确认及常规批量交付周期。",
      body: "诚铭印刷透明化生产节点追踪，了解从打样确认到流水线量产的标准化协同周期。",
    },
    en: {
      title: "Proofing, Turnaround & MOQ",
      description: "Minimum order quantities, digital proofing, pressroom wet proofs, and production turnaround timelines.",
      body: "Clear step-by-step breakdown of how sample proofing, color sign-offs, and mass production workflows operate.",
    },
  },
  {
    slug: "logistics-compliance",
    weight: 40,
    icon: "Truck",
    zh: {
      title: "包装防护与跨境物流",
      description: "瓦楞纸箱抗压包装、防潮真空塑封、欧美出口 FSC 认证及报关交付说明。",
      body: "大宗印品海运防潮、防撞抗摔打包标准，以及出口欧美主流市场的绿色环保合规文件准备。",
    },
    en: {
      title: "Packaging, Logistics & Compliance",
      description: "Reinforced palletized packaging, ocean anti-moisture sealing, FSC certifications, and global freight.",
      body: "Industrial packing benchmarks for overseas sea freight containers and international environmental compliance standards.",
    },
  },
]

const helpArticlesData = [
  {
    slug: "how-to-set-bleed-margins",
    category: "prepress-standards",
    weight: 1,
    is_faq: true,
    zh: {
      title: "画册与印刷品出血位（Bleed）通常需要预留多少毫米？",
      tags: ["出血位", "印前排版", "切边裁切", "InDesign"],
      summary: "常规画册单张或骑马订、胶装书刊四周需统一预留 3mm 出血位；超厚精装书盒封壳需预留 15mm-20mm 包边位。",
      body: `## 为什么印刷品必须预留出血位？\n\n在大宗工业印刷与印后切书环节，高速切纸机裁切存在微米级的物理机械公差（通常为 ±0.5mm 内）。若设计稿四周未预留延伸超出裁切线的背景图或底色，裁切微移即会导致边缘露白，严重影响成品品质。\n\n### 常用尺寸出血标准\n1. **常规平张画册/折页/单张**：四边各留 **3mm** 出血（如 A4 成品 210×285mm，含出血文件尺寸为 216×291mm）。\n2. **精装书壳包边**：硬壳纸板需要包折到底，四周必须预留 **15mm ~ 20mm** 的翻折包边出血。\n3. **重要文字安全边距**：正文文字与有效图表务必距离裁切线至少 **5mm** 以上，避免装订被压字或裁切边缘受损。\n\n### 软件导出推荐设置\n- **Adobe InDesign / Illustrator**：导出 PDF 时勾选“使用文档出血设置”，并勾选“裁切标记”（内移 3mm 偏移量，防止裁切线落入出血区）。`,
    },
    en: {
      title: "How many millimeters of bleed margin should be set for catalogs?",
      tags: ["Bleed Margins", "Prepress Setup", "Die-cutting", "Adobe InDesign"],
      summary: "Standard catalogs and perfect bound booklets require a 3mm (0.125 in) bleed on all edges; hardcover outer casings require 15-20mm for folding.",
      body: `## Why are Bleed Margins Essential in Industrial Printing?\n\nHigh-speed guillotine paper trimmers operate within mechanical tolerances of approx ±0.5mm. Without artwork extending past the trim line, minor sheet shifts can reveal unsightly white paper edges on the finished product.\n\n### Standard Bleed Dimensions\n1. **Standard Booklets, Softcovers & Folders**: Add **3mm** (0.125 inches) bleed on all exterior trim borders.\n2. **Casebound Hardcover Wraps**: Greyboard wrapped outer covers require a **15mm to 20mm** turnaround bleed for edge wrapping.\n3. **Text Safety Margin**: Keep critical typography, barcodes, and logos at least **5mm inside** the trim boundary to guarantee legibility post-trim.\n\n### Recommended PDF Export Settings\n- Use **PDF/X-4:2010** format with Bleed Marks activated (3mm offset) and full font embedding.`,
    },
  },
  {
    slug: "rgb-to-cmyk-color-conversion",
    category: "prepress-standards",
    weight: 2,
    is_faq: true,
    zh: {
      title: "为什么设计稿在屏幕上的鲜艳色彩印出来变暗？RGB 与 CMYK 差异解析",
      tags: ["CMYK转换", "色彩管理", "荧光色", "ISO12647"],
      summary: "电脑屏幕基于 RGB 色光发光原理，而印刷机使用 CMYK 减色吸光色料。高饱和荧光绿与亮青在 CMYK 色域之外，印前需转换并校准。",
      body: `## 核心发光原理差异\n\n- **RGB 色光模式**：加色混合，通过屏幕红、绿、蓝像素发光叠加产生颜色，色域宽广，能够显示高饱和荧光色和极为耀眼的蓝绿色。\n- **CMYK 色料模式**：减色吸收，依赖青、品红、黄、黑四色油墨涂覆在白纸上反射环境光，印刷物理色域显著小于 RGB 显示器。\n\n### 解决印出偏色或变暗的实用方法\n1. **提前在 CMYK 工作空间设计**：排版前将软件色彩配置文件设置为 **FOGRA39 (ISO 12647-2)** 或 **GRACoL 2006**。\n2. **采用专色（Pantone）印刷**：对于超饱和品牌色（如高亮荧光黄、电光橙、蒂芙尼蓝），可选用专色油墨印制，实现超越普通 CMYK 表现力的惊艳色彩。\n3. **诚铭打样保障**：提供 Epson 高精数码色彩打样，打样纸张经色彩管理曲线对标海德堡印刷机，所见即所得。`,
    },
    en: {
      title: "Why do bright screen colors print darker? Understanding RGB vs CMYK",
      tags: ["CMYK Conversion", "Color Management", "Pantone Spot Colors", "ISO 12647"],
      summary: "Monitors emit RGB light across a broad spectrum, whereas offset printing relies on CMYK light absorption. Out-of-gamut shades require spot color inking.",
      body: `## Additive vs Subtractive Color Physics\n\n- **RGB Light Spectrum**: Additive color mixing generated by screen pixels, producing radiant neon shades and vivid greens that paper inks cannot physically reflect.\n- **CMYK Ink Absorption**: Subtractive inking where Cyan, Magenta, Yellow, and Key (Black) pigments absorb specific light wavelengths reflected off white substrate fibers.\n\n### Best Practices to Prevent Mismatches\n1. **Pre-convert to Standard Profiles**: Set target profile to **ISO Coated v2 (FOGRA39)** or **GRACoL 2013** prior to final layout.\n2. **Specify Pantone Spot Colors**: For ultra-vivid brand hues (e.g., Tiffany Blue, Reflex Blue, Fluorescents), utilize direct 5th or 6th spot color units.\n3. **Certified Proofing**: Review physical certified contract digital proofs calibrated to Delta E < 1.5 tolerances before approving mass production.`,
    },
  },
  {
    slug: "hardcover-vs-pur-softcover-binding",
    category: "paper-finishing",
    weight: 3,
    is_faq: true,
    zh: {
      title: "精装画册与 PUR 无线胶装画册该如何选择？装订工艺优缺点对比",
      tags: ["精装画册", "PUR胶装", "锁线装订", "装订选型"],
      summary: "高端企业年刊、艺术藏书与地产楼书推荐锁线精装（硬壳+方脊，耐久保值）；商务产品目录与定期期刊推荐瑞士马天尼 PUR 胶装（平整耐翻、性价比高）。",
      body: `## 两大主流装订工艺深度对比\n\n### 1. 工业级锁线精装（Casebound / Hardcover）\n- **结构工艺**：内页经全自动折页后穿线锁固成书芯，封面选用 2.5mm~3.0mm 进口灰板裱糊特种纸或皮革，并加贴衬纸、堵头布与丝带书签。\n- **核心优势**：外观尊贵厚重，书脊方正挺括，翻开可 **180° 完全平摊**，保存寿命长达数十年。\n- **推荐场景**：企业成立周年典藏、顶级艺术摄影作品集、豪华汽车及高端地产品牌画册。\n\n### 2. 瑞士马天尼 PUR 无线胶装（PUR Softcover）\n- **结构工艺**：采用高分子聚氨酯（PUR）热熔反应胶，胶水与纸张纤维中的湿气发生化学交联反应固化。\n- **核心优势**：胶层韧性强、极薄（仅 0.3mm），耐高低温（-40℃ 至 120℃ 不脆化不断胶），承印 250g 厚重铜版纸翻折无脱页风险，成本显著低于硬壳精装。\n- **推荐场景**：展会大批量派发产品样本、出海采购目录、时尚型录与学术报告。`,
    },
    en: {
      title: "Casebound Hardcover vs PUR Perfect Binding: Which to Choose?",
      tags: ["Hardcover Casing", "PUR Binding", "Thread Sewing", "Binding Comparison"],
      summary: "Choose thread-sewn hardcovers for corporate anniversary books and art catalogs (lays flat 180°); choose PUR softcovers for cost-effective, high-durability trade catalogs.",
      body: `## Technical Comparison of Core Binding Technologies\n\n### 1. Thread-Sewn Casebound Hardcover\n- **Construction**: Folded signatures sewn with nylon thread, encased in 2.5mm–3.0mm European greyboard wrapped with coated art stock, cloth, or vegan leather.\n- **Key Benefits**: Premium perceived value, rigid square spine, lays completely **flat at 180°** without springback, archival longevity.\n- **Ideal For**: Executive anniversary monographs, high-end real estate presentation tomes, and museum fine art monographs.\n\n### 2. Swiss Muller Martini PUR Softcover\n- **Construction**: Polyurethane Reactive (PUR) hot-melt adhesive that cures via ambient humidity to form structural polymer crosslinks.\n- **Key Benefits**: Super-thin adhesive spine (0.3mm), exceptional pull strength, withstands extreme climate temperature swings (-40°C to 120°C) without brittle spine cracks.\n- **Ideal For**: High-volume export product catalogs, industrial equipment parts handbooks, and distributor sales volumes.`,
    },
  },
  {
    slug: "paper-gsm-and-caliper-thickness",
    category: "paper-finishing",
    weight: 4,
    is_faq: false,
    zh: {
      title: "铜版纸、哑粉纸与特种纸的克重（GSM）与厚度（Caliper）换算速查表",
      tags: ["克重换算", "纸张厚度", "书脊计算", "纸张选型"],
      summary: "克重（g/m²）代表每平方米纸张重量，厚度由纸张松厚度（Bulk）决定。同等克重下，松厚度高的特种纸或轻型纸比铜版纸更厚实挺拔。",
      body: `## 为什么同样 157g 的纸张，手感厚度截然不同？\n\n克重（GSM = Grams per Square Meter）衡量的是单位面积重量，而手感厚度（Caliper）取决于纤维密度和压光工艺：\n\n- **超压光铜版纸/哑粉纸**：经过高温高压金属辊反复碾压，表面平整细腻，紧度高，松厚度仅为 **0.8 ~ 0.9 cm³/g**（157g 铜版纸厚度约 0.125mm）。\n- **北欧轻型纸/胶版纸**：未经过度重力压光，纸质疏松透气，松厚度可达 **1.3 ~ 2.0 cm³/g**（同等 100g 厚度相当于 150g 铜版纸）。\n\n### 常见画册用纸书脊厚度计算公式\n\`\`\`\n书脊厚度 (mm) = (内页总 P 数 ÷ 2) × 单张纸厚度 (mm) + 封面封壳用板厚度 (约 0.5mm ~ 6mm)\n\`\`\`\n在出片前，诚铭印刷工程团队会针对所选定批次原纸使用微米千分尺测厚，提供精准到 0.1mm 的书脊设计尺寸图。`,
    },
    en: {
      title: "Paper GSM vs Caliper Thickness Conversion & Spine Calculations",
      tags: ["Paper Weight", "Caliper Thickness", "Spine Calculation", "Bulk Volume"],
      summary: "GSM measures mass per square meter, whereas physical thickness depends on paper bulk. High-bulk uncoated stocks feel noticeably thicker than calendered gloss paper.",
      body: `## Why Two 157 GSM Papers Feel Radically Different in Hand\n\n- **Calendered Gloss/Silk Art Paper**: Calendered between heated steel rollers to achieve microscopic surface flatness. Bulk factor: **0.8 to 0.9 cm³/g** (157 GSM ≈ 0.125mm).\n- **High-Bulk Uncoated Woodfree Stocks**: Lightly pressed with open fibers. Bulk factor up to **1.5 to 2.0 cm³/g** (100 GSM yields tactile thickness comparable to 150 GSM art paper).\n\n### Standard Spine Thickness Formula\n\`\`\`\nSpine Width (mm) = (Total Page Count ÷ 2) × Single Leaf Caliper (mm) + Cover Material Allowance\n\`\`\`\nOur engineering team performs micrometer batch measurements on your chosen paper lot to provide millimetric spine layout specifications prior to artwork imposition.`,
    },
  },
  {
    slug: "free-proofing-policy-and-turnaround",
    category: "ordering-proofing",
    weight: 5,
    is_faq: true,
    zh: {
      title: "诚铭印刷支持免费打样吗？打样流程与周期通常多久？",
      tags: ["免费打样", "数码样", "机台实样", "交期时效"],
      summary: "意向订货满 500 册即可申请数码打样费用在量产款中全额抵扣（实付即免）；数码样 24-48 小时顺丰发出，机台胶印打样 3-5 工作日。",
      body: `## 诚铭印刷打样政策说明\n\n为了让客户在上机批量生产前切实把握纸张手感、烫金光泽与色彩还原度，诚铭印刷提供多层级打样服务：\n\n### 1. 数码打样（Epson 11 色微喷校色样）\n- **周期**：截稿审核通过后 **24 ~ 48 小时** 极速制作并顺丰发出。\n- **用途**：核对图文排版、错别字、色彩趋向及装订页码折手顺序。\n- **费用**：签订批量定制意向合同，打样费用在批量大货尾款中 **100% 全额冲抵返还**。\n\n### 2. 机台实装样（Heidelberg 对开胶印打样）\n- **周期**：**3 ~ 5 个工作日**。\n- **用途**：选用大货同批次真实特种纸与特调专色油墨实机印刷，并制作烫金版制作 1 本完整成品。\n- **适合对象**：对品牌色彩有苛刻要求的跨国企业与豪华画册出版方。`,
    },
    en: {
      title: "Do you provide free proofing? What are the sample turnaround times?",
      tags: ["Sample Proofing", "Digital Proofs", "Press Proofs", "Turnaround"],
      summary: "Digital contract proofs are 100% credited against your final mass-production invoice; digital proofs ship in 24-48 hours, wet press proofs in 3-5 business days.",
      body: `## Chengming Proofing Protocol\n\nWe provide multi-tier pre-production samples to ensure zero color surprises prior to running high-volume offset presses:\n\n### 1. Epson 11-Color Calibrated Contract Proof\n- **Turnaround**: Ships internationally in **24 to 48 hours** via DHL/FedEx Express.\n- **Application**: Layout sign-off, color profile verification, typo audits, and binding signature checks.\n- **Policy**: Sample invoice fees are **100% deducted** from your production run balance upon confirmation.\n\n### 2. Full Machine Wet Press Proof (Heidelberg Speedmaster)\n- **Turnaround**: **3 to 5 business days**.\n- **Application**: Running actual selected specialty stocks with mixed Pantone spot inks, complete with custom foil stamping dies on a single bound dummy.\n- **Target Audience**: Luxury luxury automotive, timepiece, and high-fashion catalog directors.`,
    },
  },
  {
    slug: "minimum-order-quantity-moq",
    category: "ordering-proofing",
    weight: 6,
    is_faq: true,
    zh: {
      title: "诚铭印刷大宗定制的起订量（MOQ）是多少？少量能印吗？",
      tags: ["起订量", "MOQ", "批量印刷", "成本核算"],
      summary: "胶装画册起订量为 300 本，精装硬壳画册建议 500 本起订（最具规模成本效益）；支持数码短版几十本试单打样，量大单价更具断层优势。",
      body: `## 印刷起订量的工业成本逻辑\n\n大型对开八色胶印机每次开机印刷，均需要经历印版输出（CTP）、机台挂版、墨斗微调预润以及试印过机损耗（通常需要消耗 50~100 张校机原纸）。这些固定前期开机费分摊到 500 本以上时，单本成本会显著骤降：\n\n| 定制类型 | 建议起订量 (MOQ) | 极具性价比经济批量 | 生产周期 |\n| :--- | :--- | :--- | :--- |\n| **无线/锁线胶装画册** | 300 册 | 1,000 ~ 5,000 册 | 打样确认后 5-7 工作日 |\n| **硬壳精装大典画册** | 500 册 | 1,000 ~ 10,000 册 | 打样确认后 7-10 工作日 |\n| **折页/精装宣传封套** | 1,000 份 | 3,000 ~ 20,000 份 | 打样确认后 3-5 工作日 |\n| **特种纸礼盒包装** | 500 套 | 2,000 ~ 10,000 套 | 打样确认后 8-12 工作日 |\n\n注：若前期市场测试仅需数十本，我司提供工业级数码多色机短版快印解决方案。`,
    },
    en: {
      title: "What is your Minimum Order Quantity (MOQ) for custom catalogs?",
      tags: ["MOQ", "Minimum Quantity", "Offset Efficiency", "Cost Economics"],
      summary: "Softcover booklets start at 300 copies; hardcover editions are optimal at 500+ copies. Digital short-runs available for test marketing.",
      body: `## The Economics of Large-Format Offset Production\n\nIndustrial Heidelberg presses require CTP plate imaging, feeder setup, inking calibration, and makeready waste (50-100 makeready sheets). Amortizing these setup overheads across 500+ units unlocks exceptional unit economics:\n\n| Product Category | Recommended MOQ | Sweet-Spot Volume | Lead Time |\n| :--- | :--- | :--- | :--- |\n| **PUR Softcover Catalogs** | 300 copies | 1,000 – 5,000 copies | 5-7 working days |\n| **Casebound Hardcovers** | 500 copies | 1,000 – 10,000 copies | 7-10 working days |\n| **Brochures & Presentation Folders** | 1,000 pcs | 3,000 – 20,000 pcs | 3-5 working days |\n| **Rigid Presentation Packaging** | 500 sets | 2,000 – 10,000 sets | 8-12 working days |\n\n*Short runs of 50–200 copies can be manufactured using high-end dry toner digital presses upon request.*`,
    },
  },
  {
    slug: "ocean-shipping-humidity-protection",
    category: "logistics-compliance",
    weight: 7,
    is_faq: true,
    zh: {
      title: "跨国集装箱海运周期长，纸制品画册如何防止吸潮发霉与碰撞损坏？",
      tags: ["海运防潮", "集装箱保护", "出口包装", "打托盘"],
      summary: "采用五层高强瓦楞硬箱 + 高密度防潮收缩膜真空包裹 + 熏蒸免检出口托盘 + 集装箱专用氯化钙强效干燥剂包，保障跨洋零受潮。",
      body: `## 跨洋海运防潮防护全套工程规范\n\n纸制品在跨洋运输中需要历经数千海里及赤道温差凝露（集装箱雨现象）。诚铭印刷外贸出口订单执行极为严苛的工业防潮防摔封装流程：\n\n1. **内层防潮塑封**：每包（10-25 册）均采用 POF 环保热收缩膜全封闭密封，隔绝外界水汽。\n2. **外箱高克重防护**：选用 250g+ 五层高强瓦楞牛皮纸箱，抗压强度达 12kN/m，内衬护角珍珠棉。\n3. **机械化熏蒸托盘打包**：采用标准出口免熏蒸复合托盘（1200×1000mm 或 1100×1100mm），缠绕 6 层拉伸缠绕膜，加装顶部防水顶盖与防压护角。\n4. **集装箱吸湿棒部署**：整柜海运配备德国 Clariant 氯化钙强效集装箱吸湿带（吸收率达 250%），全程监控露点温度。`,
    },
    en: {
      title: "How do you protect paper catalogs against humidity in ocean container shipping?",
      tags: ["Ocean Shipping", "Moisture Protection", "Palletization", "Export Packaging"],
      summary: "5-ply corrugated export cartons, vacuum POF shrink-wrapping, heat-treated export pallets, and heavy-duty container desiccant poles ensure dry global delivery.",
      body: `## Engineering Against 'Container Rain' and Oceanic Moisture\n\nCrossing maritime trade routes exposes paper cargo to radical humidity spikes and dew point condensation. We employ a 4-tier industrial protective regime:\n\n1. **Hermetic Inner Shrink-Wrap**: Book bundles (10–25 units) are hermetically sealed in heavy-duty POF barrier film.\n2. **5-Ply Heavy-Duty Master Cartons**: Fabricated from virgin kraft corrugated board with edge crush resistance rating > 12 kN/m.\n3. **Automated Palletization**: Heat-treated ISPM-15 compliant pallets wrapped in 6-layer high-tensile stretch film with reinforced corner boards and raincaps.\n4. **Container Desiccant Poles**: High-capacity calcium chloride container desiccant poles (absorbing 250% dry weight) deployed to actively prevent condensation.`,
    },
  },
  {
    slug: "fsc-and-eco-compliance-for-export",
    category: "logistics-compliance",
    weight: 8,
    is_faq: false,
    zh: {
      title: "出口欧美主流市场的印刷品需要满足哪些环保认证？（FSC / 无醇大豆墨）",
      tags: ["FSC认证", "绿色环保", "大豆油墨", "欧美出口合规"],
      summary: "诚铭印刷持有完整的 FSC 产销监管链（CoC）认证证书，全线应用大豆基无植物毒性油墨与 ROHS/REACH 环保胶水，全量支持清关合规背书。",
      body: `## 国际环保法律合规指引\n\n欧美市场对进口纸制品的木材来源合法性与重金属残留管控极其严格：\n\n### 1. FSC 森林产销监管链认证（FSC Chain of Custody）\n- 确保所用木浆全部源自经可持续管理、不破坏生态多样性的天然人工培育林。\n- 客户画册封底可合法印制由我司授权的专用 FSC 认证编码徽标（FSC 100% 或 FSC Mix）。\n\n### 2. 环保植物大豆基油墨（Bio-Soy Inks）\n- 挥发性有机化合物（VOCs）含量 < 1%，完全剔除传统石油溶剂及铅、汞等重金属，无刺激异味，符合玩具及儿童读物环保安全标准。\n\n### 3. 出口通关合规文件支持\n- 随货提供完整的原材料原产地证明（COO）、MSDS 化学品安全说明书及 SGS/TUV 重金属零检验证书。`,
    },
    en: {
      title: "Which environmental certifications are required for US and EU print exports?",
      tags: ["FSC Certified", "Eco Compliance", "Bio Soy Inks", "Customs Clearance"],
      summary: "Chengming maintains full FSC Chain of Custody accreditation and exclusively utilizes VOC-compliant vegetable bio-soy inks with full REACH and RoHS laboratory reports.",
      body: `## Navigating International Environmental Trade Compliance\n\nEuropean (EUDR / REACH) and American (Lacey Act / CPSIA) regulations enforce strict pulp origin transparency:\n\n### 1. FSC Chain of Custody (CoC) Certification\n- Guarantees pulp fibers derive exclusively from sustainably managed forestry reserves.\n- Enables authorized placement of our registered FSC label and CoC license code on your published back covers.\n\n### 2. Vegetable & Bio-Soy Inks\n- Volatile Organic Compound (VOC) emissions < 1%, zero heavy metals (Lead, Cadmium, Hexavalent Chromium), completely odorless and compliant with EN 71-3 toy safety benchmarks.\n\n### 3. Full Export Documentation Support\n- Every shipment includes Certificate of Origin (COO), RoHS/REACH compliance declarations, and SGS laboratory toxicology reports for frictionless customs clearance.`,
    },
  },
]

async function main() {
  console.log("🚀 开始生成全量演示数据 (Starting SEED generation)...")

  // 0. 写入全局配置 (Settings: site_info, navigation, footer)
  console.log("⚙️ 正在写入全局配置 (Settings: site_info, navigation, footer)...")
  await ensureDir(path.join(CONTENT_DIR, "settings"))
  await writeJson(path.join(CONTENT_DIR, "settings", "site_info.json"), siteInfoData)
  await writeJson(path.join(CONTENT_DIR, "settings", "navigation.json"), navigationData)
  await writeJson(path.join(CONTENT_DIR, "settings", "footer.json"), footerData)

  // 1. 生成产品分类 (Product Categories)
  console.log("📦 正在写入产品分类 (Product Categories)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "product_categories", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "product_categories", "en"))
  for (const cat of productCategoriesData) {
    const seedImg = `https://picsum.photos/seed/cat-prd-${cat.slug}/1200/800.webp`
    const fmZh = {
      title: cat.zh.title,
      weight: cat.weight,
      cover: { image: seedImg, alt: `${cat.zh.title} - 分类封面图` },
      description: cat.zh.description,
      seo: {
        title: `${cat.zh.title} 定制印刷厂家与工艺选型 - 诚铭印刷`,
        description: cat.zh.description,
        og_image: seedImg,
        no_index: false,
      },
    }
    const fmEn = {
      title: cat.en.title,
      weight: cat.weight,
      cover: { image: seedImg, alt: `${cat.en.title} - Category Banner` },
      description: cat.en.description,
      seo: {
        title: `${cat.en.title} Custom Manufacturing | Chengming`,
        description: cat.en.description,
        og_image: seedImg,
        no_index: false,
      },
    }
    await writeMarkdown(path.join(CONTENT_DIR, "product_categories", "zh", `${cat.slug}.md`), fmZh, cat.zh.body)
    await writeMarkdown(path.join(CONTENT_DIR, "product_categories", "en", `${cat.slug}.md`), fmEn, cat.en.body)
  }

  // 2. 生成设备分类 (Machine Categories)
  console.log("🖨️ 正在写入设备分类 (Machine Categories)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "machine_categories", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "machine_categories", "en"))
  for (const cat of machineCategoriesData) {
    const seedImg = `https://picsum.photos/seed/cat-mac-${cat.slug}/1200/800.webp`
    const fmZh = {
      title: cat.zh.title,
      weight: cat.weight,
      cover: { image: seedImg, alt: `${cat.zh.title} - 车间设备分类图` },
      description: cat.zh.description,
      seo: {
        title: `${cat.zh.title} 印刷生产线与产能设备 - 诚铭印刷`,
        description: cat.zh.description,
        og_image: seedImg,
        no_index: false,
      },
    }
    const fmEn = {
      title: cat.en.title,
      weight: cat.weight,
      cover: { image: seedImg, alt: `${cat.en.title} - Pressroom Category Banner` },
      description: cat.en.description,
      seo: {
        title: `${cat.en.title} Industrial Printing Fleet | Chengming`,
        description: cat.en.description,
        og_image: seedImg,
        no_index: false,
      },
    }
    await writeMarkdown(path.join(CONTENT_DIR, "machine_categories", "zh", `${cat.slug}.md`), fmZh, cat.zh.body)
    await writeMarkdown(path.join(CONTENT_DIR, "machine_categories", "en", `${cat.slug}.md`), fmEn, cat.en.body)
  }

  // 3. 生成文章分类 (Article Categories)
  console.log("📰 正在写入文章分类 (Article Categories)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "article_categories", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "article_categories", "en"))
  for (const cat of articleCategoriesData) {
    const seedImg = `https://picsum.photos/seed/cat-art-${cat.slug}/1200/800.webp`
    const fmZh = {
      title: cat.zh.title,
      weight: cat.weight,
      cover: { image: seedImg, alt: `${cat.zh.title} - 专栏封面配图` },
      description: cat.zh.description,
      seo: {
        title: `${cat.zh.title} 印刷知识专栏与行业报道 - 诚铭印刷`,
        description: cat.zh.description,
        og_image: seedImg,
        no_index: false,
      },
    }
    const fmEn = {
      title: cat.en.title,
      weight: cat.weight,
      cover: { image: seedImg, alt: `${cat.en.title} - Column Banner` },
      description: cat.en.description,
      seo: {
        title: `${cat.en.title} Editorial & Technical Articles | Chengming`,
        description: cat.en.description,
        og_image: seedImg,
        no_index: false,
      },
    }
    await writeMarkdown(path.join(CONTENT_DIR, "article_categories", "zh", `${cat.slug}.md`), fmZh, cat.zh.body)
    await writeMarkdown(path.join(CONTENT_DIR, "article_categories", "en", `${cat.slug}.md`), fmEn, cat.en.body)
  }

  // 4. 生成客户案例项目 (Projects)
  console.log("🏆 正在写入项目管理案例 (Projects)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "product_projects", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "product_projects", "en"))
  for (const p of projectsData) {
    const seedImg = `https://picsum.photos/seed/project-${p.slug}/1200/800.webp`
    const fmZh = {
      title: p.zh.title,
      category: p.category,
      status: p.status,
      weight: p.weight ?? 100,
      client: p.client,
      year: p.year,
      updated_at: new Date(p.year, (p.slug.length % 12), 15).toISOString(),
      cover: { image: seedImg, alt: `${p.zh.title} - 项目实物图` },
      description: p.zh.description,
      seo: {
        title: `${p.zh.title} 案例全景解析 - 诚铭印刷`,
        description: p.zh.description,
        og_image: seedImg,
        no_index: false,
      },
    }
    const projCategoryEnMap = {
      "商业品牌": "Commercial Brands",
      "文化艺术": "Culture & Art",
      "地产建筑": "Real Estate & Architecture",
      "学术出版": "Academic Publishing",
      "科技创新": "Tech & Innovation",
    }
    const projStatusEnMap = {
      "进行中": "In Progress",
      "已结案": "Completed",
      "持续服务": "Ongoing Service",
    }
    const fmEn = {
      title: p.en.title,
      category: projCategoryEnMap[p.category] || "Commercial Brands",
      status: projStatusEnMap[p.status] || "Completed",
      weight: p.weight ?? 100,
      client: p.en.client_en,
      year: p.year,
      updated_at: new Date(p.year, (p.slug.length % 12), 15).toISOString(),
      cover: { image: seedImg, alt: `${p.en.title} - Finished Case Showcase` },
      description: p.en.description,
      seo: {
        title: `${p.en.title} Case Study | Chengming Printing`,
        description: p.en.description,
        og_image: seedImg,
        no_index: false,
      },
    }
    await writeMarkdown(path.join(CONTENT_DIR, "product_projects", "zh", `${p.slug}.md`), fmZh, p.zh.body)
    await writeMarkdown(path.join(CONTENT_DIR, "product_projects", "en", `${p.slug}.md`), fmEn, p.en.body)
  }

  // 5. 生成机器设备 (20 Machines)
  console.log("⚙️ 正在写入 20 台机器设备 (20 Machines)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "machines", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "machines", "en"))
  for (const m of machinesSeedData) {
    const seedCover = `https://picsum.photos/seed/mac-cover-${m.slug}/1200/800.webp`
    const seedG1 = `https://picsum.photos/seed/mac-g1-${m.slug}/1200/800.webp`
    const seedG2 = `https://picsum.photos/seed/mac-g2-${m.slug}/1200/800.webp`
    const seedVid = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"

    const specsZh = [
      { label: "机型代码 / 型号", value: m.zh.specs.model },
      { label: "最大进纸 / 承印幅面", value: m.zh.specs.max_size },
      { label: "印刷色数 / 联线单元", value: m.zh.specs.colors },
      { label: "最高额定生产速度", value: m.zh.specs.speed },
      { label: "设备出厂年份", value: `${m.zh.specs.year} 年出厂` },
    ]

    const specsEn = [
      { label: "Machine Model", value: m.en.specs.model },
      { label: "Max Sheet / Web Size", value: m.en.specs.max_size },
      { label: "Colors / Inline Units", value: m.en.specs.colors },
      { label: "Max Production Speed", value: m.en.specs.speed },
      { label: "Manufacture Year", value: `${m.en.specs.year}` },
    ]

    const fmZh = {
      title: m.zh.title,
      description: m.zh.description,
      category: m.category,
      brand: m.brand,
      tags: ["工业印刷机", "进口设备", "高保真", "高精度制造"],
      for_sale: m.for_sale,
      updated_at: new Date(m.zh.specs.year, 5, 20).toISOString(),
      cover: { image: seedCover, alt: `${m.zh.title} - 车间设备正面实拍` },
      gallery: [
        { image: seedG1, alt: `${m.zh.title} - 关键机组特写 01` },
        { image: seedG2, alt: `${m.zh.title} - 电脑操作台与控制系统 02` },
      ],
      video: { src: seedVid, title: `${m.zh.title} 高速运转实况演示` },
      specs: specsZh,
      seo: {
        title: `${m.zh.title} 设备性能参数与生产能力 - 诚铭印刷`,
        description: m.zh.description,
        og_image: seedCover,
        no_index: false,
      },
    }

    const fmEn = {
      title: m.en.title,
      description: m.en.description,
      category: m.category,
      brand: m.brand,
      tags: ["Industrial Press", "Precision Engineering", "High Fidelity", "German Machinery"],
      for_sale: m.for_sale,
      updated_at: new Date(m.zh.specs.year, 5, 20).toISOString(),
      cover: { image: seedCover, alt: `${m.en.title} - Pressroom Machine View` },
      gallery: [
        { image: seedG1, alt: `${m.en.title} - Core Inking Units 01` },
        { image: seedG2, alt: `${m.en.title} - Press Console & Control Interface 02` },
      ],
      video: { src: seedVid, title: `${m.en.title} High-Speed Run Video Demo` },
      specs: specsEn,
      seo: {
        title: `${m.en.title} Specifications & Production Capacity | Chengming`,
        description: m.en.description,
        og_image: seedCover,
        no_index: false,
      },
    }

    const bodyZh = `## 设备性能与工艺亮点\n\n该机型是诚铭印刷智能制造车间的中坚力量。配备全数字化远程控制台、智能连续供墨系统以及微米级动态压力补偿，确保在高饱和深色印品与连续大平网印刷中均能达到均匀饱满、无墨杠、无飞墨的严苛品质。\n\n- **超高效率**：最高生产速度达 **${m.zh.specs.speed}**。\n- **幅面能力**：支持 **${m.zh.specs.max_size}**，满足国内外主流大开本与特异规格印制。\n- **品控保证**：配备在线光学分光测色仪，自动校正网点扩大与套准偏差。`
    const bodyEn = `## Mechanical Performance & Technology\n\nServing as the backbone of Chengming Printing's automated manufacturing plant, this machine features computerized remote inking, precision impression cylinders, and dynamic register compensation to eliminate streaking and ghosting.\n\n- **Production Speed**: Up to **${m.en.specs.speed}**.\n- **Format Capability**: Handles **${m.en.specs.max_size}** effortlessly.\n- **Quality Protocol**: Integrated closed-loop color scanning maintains strict Delta E conformance across entire print runs.`

    await writeMarkdown(path.join(CONTENT_DIR, "machines", "zh", `${m.slug}.md`), fmZh, bodyZh)
    await writeMarkdown(path.join(CONTENT_DIR, "machines", "en", `${m.slug}.md`), fmEn, bodyEn)
  }

  // 6. 生成产品 (200 Products)
  console.log("📚 正在批量生成 200 个印刷产品 (200 Products)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "products", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "products", "en"))
  const productsList = generateProducts()
  for (const p of productsList) {
    const fmZh = {
      title: p.zh.title,
      description: p.zh.description,
      category: p.category,
      project: p.project,
      sku: p.sku,
      updated_at: new Date(2026, 0, 1 + (productsList.indexOf(p) % 280), 10, 30).toISOString(),
      brand: "诚铭印刷",
      inquiry_status: p.inquiry_status_zh,
      tags: p.zh.tags,
      cover: { image: p.cover_image, alt: p.zh.cover_alt },
      gallery: p.gallery.map((g) => ({ image: g.image, alt: g.alt_zh })),
      video: p.video ? { src: p.video.src, title: p.video.title_zh } : undefined,
      specs: {
        ...p.zh.specs,
        page_count: p.page_count,
      },
      seo: p.zh.seo,
    }

    const fmEn = {
      title: p.en.title,
      description: p.en.description,
      category: p.category,
      project: p.project,
      sku: p.sku,
      updated_at: new Date(2026, 0, 1 + (productsList.indexOf(p) % 280), 10, 30).toISOString(),
      brand: "Chengming Printing",
      inquiry_status: p.inquiry_status_en,
      tags: p.en.tags,
      cover: { image: p.cover_image, alt: p.en.cover_alt },
      gallery: p.gallery.map((g) => ({ image: g.image, alt: g.alt_en })),
      video: p.video ? { src: p.video.src, title: p.video.title_en } : undefined,
      specs: {
        ...p.en.specs,
        page_count: p.page_count,
      },
      seo: p.en.seo,
    }

    await writeMarkdown(path.join(CONTENT_DIR, "products", "zh", `${p.slug}.md`), fmZh, p.zh.body)
    await writeMarkdown(path.join(CONTENT_DIR, "products", "en", `${p.slug}.md`), fmEn, p.en.body)
  }

  // 7. 生成文章 (50 Articles)
  console.log("✍️ 正在批量生成 50 篇深度专业文章 (50 Articles)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "articles", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "articles", "en"))
  const articlesList = generateArticles()
  for (const a of articlesList) {
    const fmZh = {
      title: a.zh.title,
      category: a.category,
      tags: a.zh.tags,
      date: a.date,
      date_modified: a.date_modified,
      author: a.author,
      draft: false,
      is_hot: a.is_hot,
      cover: { image: a.cover_image, alt: a.zh.cover_alt },
      description: a.zh.description,
      seo: a.zh.seo,
    }

    const fmEn = {
      title: a.en.title,
      category: a.category,
      tags: a.en.tags,
      date: a.date,
      date_modified: a.date_modified,
      author: a.author_en,
      draft: false,
      is_hot: a.is_hot,
      cover: { image: a.cover_image, alt: a.en.cover_alt },
      description: a.en.description,
      seo: a.en.seo,
    }

    await writeMarkdown(path.join(CONTENT_DIR, "articles", "zh", a.fileName), fmZh, a.zh.body)
    await writeMarkdown(path.join(CONTENT_DIR, "articles", "en", a.fileName), fmEn, a.en.body)
  }

  // 8. 生成普通页面 (Pages with Dynamic Blocks)
  console.log("📄 正在生成独立普通页面 (Pages with Dynamic Blocks)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "pages", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "pages", "en"))
  for (const page of pagesSeedData) {
    const fmZh = {
      title: page.zh.title,
      slug: page.slug,
      updated_at: new Date("2026-10-21T10:00:00Z").toISOString(),
      description: page.zh.description,
      blocks: page.zh.blocks,
      seo: page.zh.seo,
    }
    const fmEn = {
      title: page.en.title,
      slug: page.slug,
      updated_at: new Date("2026-10-21T10:00:00Z").toISOString(),
      description: page.en.description,
      blocks: page.en.blocks,
      seo: page.en.seo,
    }
    await writeMarkdown(path.join(CONTENT_DIR, "pages", "zh", `${page.slug}.md`), fmZh, page.zh.body || "")
    await writeMarkdown(path.join(CONTENT_DIR, "pages", "en", `${page.slug}.md`), fmEn, page.en.body || "")
  }

  // 8.1 生成通用多页面示例 (Common Pages)
  console.log("📑 正在生成通用多页面 (Common Pages)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "pages_common", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "pages_common", "en"))
  const sampleCommonZh = {
    title: "2026 绿色印刷与环保纸张推广专题",
    slug: "sample-landing",
    updated_at: new Date("2026-10-24T10:00:00Z").toISOString(),
    description: "诚铭印刷 2026 全球绿色印刷与大豆环保油墨应用推广专题活动页。",
    blocks: [
      {
        type: "hero_section",
        title: "践行绿色低碳 · 引领环保印刷新未来",
        subtitle: "100% 植物大豆油墨、无醇润版与 FSC 认证森林纸张，助力品牌实现国际碳关税合规交付。",
        badge: "2026 绿色智印专项行动",
        cta_text: "申请免费环保样册",
        cta_link: "/contact",
      },
    ],
    seo: {
      title: "2026 绿色印刷专题 | 诚铭印刷",
      description: "探索诚铭印刷环保绿色材料与国际合规制造。",
      no_index: false,
    },
  }
  const sampleCommonEn = {
    title: "2026 Sustainable Printing & Eco-Paper Initiative",
    slug: "sample-landing",
    updated_at: new Date("2026-10-24T10:00:00Z").toISOString(),
    description: "Chengming Printing 2026 sustainable print manufacturing and soy ink application showcase.",
    blocks: [
      {
        type: "hero_section",
        title: "Sustainable Print Engineering for Global Brands",
        subtitle: "100% bio soy inks, alcohol-free dampening, and FSC certified stocks tailored for international carbon compliance.",
        badge: "2026 Sustainability Initiative",
        cta_text: "Request Eco Sample Kit",
        cta_link: "/contact",
      },
    ],
    seo: {
      title: "2026 Sustainable Printing Campaign | Chengming Printing",
      description: "Discover Chengming Printing eco-friendly materials and global certifications.",
      no_index: false,
    },
  }
  await writeMarkdown(path.join(CONTENT_DIR, "pages_common", "zh", "sample-landing.md"), sampleCommonZh, "本页面为通过「通用多页面」创建的推广专题示例内容。支持自由添加、排序各种动态组件。")
  await writeMarkdown(path.join(CONTENT_DIR, "pages_common", "en", "sample-landing.md"), sampleCommonEn, "This page is a sample custom promotional landing page created via Common Pages collection.")

  // 9. 生成帮助中心分类 (Help Categories)
  console.log("💡 正在写入帮助中心分类 (Help Categories)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "help_categories", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "help_categories", "en"))
  for (const cat of helpCategoriesData) {
    const fmZh = {
      title: cat.zh.title,
      weight: cat.weight,
      icon: cat.icon,
      description: cat.zh.description,
      seo: {
        title: `${cat.zh.title} - 诚铭印刷客户支持与帮助中心`,
        description: cat.zh.description,
        no_index: false,
      },
    }
    const fmEn = {
      title: cat.en.title,
      weight: cat.weight,
      icon: cat.icon,
      description: cat.en.description,
      seo: {
        title: `${cat.en.title} | Chengming Printing Help Center`,
        description: cat.en.description,
        no_index: false,
      },
    }
    await writeMarkdown(path.join(CONTENT_DIR, "help_categories", "zh", `${cat.slug}.md`), fmZh, cat.zh.body)
    await writeMarkdown(path.join(CONTENT_DIR, "help_categories", "en", `${cat.slug}.md`), fmEn, cat.en.body)
  }

  // 10. 生成帮助中心文档与问答 (Help Articles)
  console.log("❓ 正在写入帮助中心文档与问答 (Help Articles)...")
  await cleanMarkdownDir(path.join(CONTENT_DIR, "help_articles", "zh"))
  await cleanMarkdownDir(path.join(CONTENT_DIR, "help_articles", "en"))
  for (const doc of helpArticlesData) {
    const fmZh = {
      title: doc.zh.title,
      category: doc.category,
      weight: doc.weight,
      updated_at: new Date("2026-10-20T12:00:00Z").toISOString(),
      is_faq: doc.is_faq,
      tags: doc.zh.tags,
      summary: doc.zh.summary,
      seo: {
        title: `${doc.zh.title} - 诚铭印刷常见问题与知识库`,
        description: doc.zh.summary,
        no_index: false,
      },
    }
    const fmEn = {
      title: doc.en.title,
      category: doc.category,
      weight: doc.weight,
      updated_at: new Date("2026-10-20T12:00:00Z").toISOString(),
      is_faq: doc.is_faq,
      tags: doc.en.tags,
      summary: doc.en.summary,
      seo: {
        title: `${doc.en.title} | Chengming Knowledge Base`,
        description: doc.en.summary,
        no_index: false,
      },
    }
    await writeMarkdown(path.join(CONTENT_DIR, "help_articles", "zh", `${doc.slug}.md`), fmZh, doc.zh.body)
    await writeMarkdown(path.join(CONTENT_DIR, "help_articles", "en", `${doc.slug}.md`), fmEn, doc.en.body)
  }

  console.log("🎉 全量 SEED 演示数据生成完成！")
  console.log(`- 全局设置: site_info.json, navigation.json, footer.json (全双语中英覆盖)`)
  console.log(`- 产品总数: ${productsList.length * 2} (中英双语各 ${productsList.length} 个)`)
  console.log(`- 机器总数: ${machinesSeedData.length * 2} (中英双语各 ${machinesSeedData.length} 台)`)
  console.log(`- 文章总数: ${articlesList.length * 2} (中英双语各 ${articlesList.length} 篇)`)
  console.log(`- 项目总数: ${projectsData.length * 2} (中英双语各 ${projectsData.length} 个)`)
  console.log(`- 独立页面: ${pagesSeedData.length * 2} (中英双语各 ${pagesSeedData.length} 个核心页面，支持动态组件)
- 分类总数: ${productCategoriesData.length}个产品分类 + ${machineCategoriesData.length}个设备分类 + ${articleCategoriesData.length}个文章分类 (全双语绑定)`)
}

main().catch((err) => {
  console.error("❌ SEED 脚本执行出错:", err)
  process.exit(1)
})
