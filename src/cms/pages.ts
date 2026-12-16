import type { Collection, Field, VariableFieldType } from "@sveltia/cms"
import { seoObjectField } from "./common"
import { editorialBlocksTypes } from "./editorial_blocks"

/**
 * 1. 视觉首屏区块 (Hero Section)
 */
export const heroSectionBlock: VariableFieldType = {
  name: "hero_section",
  label: "1. 视觉首屏 (Hero Section)",
  widget: "object",
  summary: "Hero: {{fields.title}}",
  fields: [
    {
      label: "主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "副标题 / 引言 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "顶部标签徽章 (Badge)",
      name: "badge",
      widget: "string",
      required: false,
      i18n: true,
      hint: "例如：ISO 12647-2 国际色彩认证工厂",
    },
    {
      label: "主行动按钮文本 (CTA Text)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
      default: "申请免费打样 / 报价",
    },
    {
      label: "主行动按钮链接 (CTA Link)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: true,
      default: "/contact",
    },
    {
      label: "次要按钮文本",
      name: "secondary_cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "次要按钮链接",
      name: "secondary_cta_link",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "首屏大图 / 实拍图 (Image)",
      name: "image",
      widget: "image",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "首屏工况视频 (Video MP4 URL)",
      name: "video_url",
      widget: "string",
      required: false,
      i18n: "duplicate",
      hint: "可填入视频 MP4 地址进行背景动态播放",
    },
  ],
}

/**
 * 2. 特色与优势网格区块 (Features Grid)
 */
export const featuresGridBlock: VariableFieldType = {
  name: "features_grid",
  label: "2. 特色与优势网格 (Features Grid)",
  widget: "object",
  summary: "Features: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块副标题 / 说明",
      name: "section_subtitle",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "优势卡片列表",
      name: "items",
      widget: "list",
      required: true,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "卡片标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "详细描述",
          name: "description",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "图标名称 (Lucide Icon)",
          name: "icon",
          widget: "string",
          required: false,
          i18n: "duplicate",
          hint: "如：Printer, ShieldCheck, Factory, Sparkles, Award, Cpu",
        },
      ],
    },
  ],
}

/**
 * 3. 工厂实力数据统计区块 (Stats Counter)
 */
export const statsCounterBlock: VariableFieldType = {
  name: "stats_counter",
  label: "3. 工厂实力数据 (Stats Counter)",
  widget: "object",
  summary: "Stats: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块副标题",
      name: "section_subtitle",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "统计指标列表",
      name: "items",
      widget: "list",
      required: true,
      i18n: true,
      summary: "{{fields.number}}{{fields.suffix}} - {{fields.label}}",
      fields: [
        {
          label: "数值 (Number)",
          name: "number",
          widget: "string",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "单位/后缀 (Suffix)",
          name: "suffix",
          widget: "string",
          required: false,
          i18n: true,
          hint: "如：+、万张/时、㎡、条、%",
        },
        {
          label: "指标标签 (Label)",
          name: "label",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "补充说明",
          name: "description",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 4. 图文工艺介绍区块 (Rich Text)
 */
export const richTextBlock: VariableFieldType = {
  name: "rich_text",
  label: "4. 图文工艺介绍 (Rich Text)",
  widget: "object",
  summary: "RichText: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "正文内容 (Markdown)",
      name: "content",
      widget: "markdown",
      required: true,
      i18n: true,
    },
    {
      label: "排版配图",
      name: "image",
      widget: "image",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "配图位置",
      name: "image_position",
      widget: "select",
      required: false,
      default: "right",
      options: [
        { label: "居右 (Right)", value: "right" },
        { label: "居左 (Left)", value: "left" },
        { label: "居中大图 (Full Width)", value: "center" },
      ],
      i18n: "duplicate",
    },
  ],
}

/**
 * 5. 高清画廊图集区块 (Gallery Showcase)
 */
export const galleryShowcaseBlock: VariableFieldType = {
  name: "gallery_showcase",
  label: "5. 高清画廊展示 (Gallery Showcase)",
  widget: "object",
  summary: "Gallery: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块说明",
      name: "section_subtitle",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "图片列表",
      name: "images",
      widget: "list",
      required: true,
      i18n: true,
      summary: "{{fields.alt}}",
      fields: [
        {
          label: "图片文件",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt / 说明",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "图说配文 (Caption)",
          name: "caption",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 6. 工艺与合作流程区块 (Process Steps)
 */
export const processStepsBlock: VariableFieldType = {
  name: "process_steps",
  label: "6. 工艺与合作流程 (Process Steps)",
  widget: "object",
  summary: "Process: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块副标题",
      name: "section_subtitle",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "流程步骤清单",
      name: "steps",
      widget: "list",
      required: true,
      i18n: true,
      summary: "{{fields.step_number}}. {{fields.title}}",
      fields: [
        {
          label: "步骤序号 (Step Number)",
          name: "step_number",
          widget: "string",
          required: true,
          i18n: "duplicate",
          hint: "如：01, 02, 03, 04",
        },
        {
          label: "步骤名称",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "步骤详细说明",
          name: "description",
          widget: "text",
          required: true,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 7. 常见问题解答手风琴区块 (FAQ Accordion)
 */
export const faqAccordionBlock: VariableFieldType = {
  name: "faq_accordion",
  label: "7. 常见问题解答 (FAQ 08 分类 / 手风琴)",
  widget: "object",
  summary: "FAQ: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块说明",
      name: "section_subtitle",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "按主题分组的问答 (FAQ 08 推荐模式，可选)",
      name: "categories",
      widget: "list",
      required: false,
      i18n: true,
      summary: "{{fields.category}}",
      fields: [
        {
          label: "主题分类名称 (Category)",
          name: "category",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "分类图标 (Icon)",
          name: "icon",
          widget: "select",
          required: false,
          default: "help",
          options: [
            { label: "订单与起订 (package)", value: "package" },
            { label: "印前与打样 (file)", value: "file" },
            { label: "色彩与工艺 (palette)", value: "palette" },
            { label: "交期与物流 (truck)", value: "truck" },
            { label: "报价与结算 (dollar)", value: "dollar" },
            { label: "印刷生产 (printer)", value: "printer" },
            { label: "品质保障 (shield)", value: "shield" },
            { label: "服务支持 (users)", value: "users" },
            { label: "通用帮助 (help)", value: "help" },
          ],
          i18n: "duplicate",
        },
        {
          label: "该分类下的问答清单",
          name: "items",
          widget: "list",
          required: true,
          i18n: true,
          summary: "{{fields.question}}",
          fields: [
            {
              label: "问题 (Question)",
              name: "question",
              widget: "string",
              required: true,
              i18n: true,
            },
            {
              label: "解答 (Answer)",
              name: "answer",
              widget: "text",
              required: true,
              i18n: true,
            },
          ],
        },
      ],
    },
    {
      label: "平铺问答清单（若未填写上方分组时使用）",
      name: "items",
      widget: "list",
      required: false,
      i18n: true,
      summary: "{{fields.question}}",
      fields: [
        {
          label: "问题 (Question)",
          name: "question",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "解答 (Answer)",
          name: "answer",
          widget: "text",
          required: true,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 8. 预约打样与询价 CTA 横幅区块 (CTA Banner)
 */
export const ctaBannerBlock: VariableFieldType = {
  name: "cta_banner",
  label: "8. 行动号召横幅 (CTA Banner)",
  widget: "object",
  summary: "CTA: {{fields.title}}",
  fields: [
    {
      label: "CTA 主标题",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "详细说明文案",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "主按钮文本",
      name: "button_text",
      widget: "string",
      required: true,
      i18n: true,
      default: "立即申请免费打样",
    },
    {
      label: "主按钮链接 (URL)",
      name: "button_url",
      widget: "string",
      required: true,
      i18n: true,
      default: "/contact",
    },
    {
      label: "背景大图",
      name: "background_image",
      widget: "image",
      required: false,
      i18n: "duplicate",
    },
  ],
}

/**
 * 所有支持动态注册的组件变体清单 (Variable Types for Page Blocks)
 */
/**
 * 9. 权威资质认证背书区块 (Certifications Showcase)
 */
export const certificationsShowcaseBlock: VariableFieldType = {
  name: "certifications_showcase",
  label: "9. 权威资质认证 (Certifications Showcase)",
  widget: "object",
  summary: "Certifications: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: false,
      i18n: true,
      default: "权威资质认证与绿色印刷体系",
    },
    {
      label: "区块副标题 / 说明",
      name: "section_subtitle",
      widget: "text",
      required: false,
      i18n: true,
      default: "坚持工业级公差管控与环保可持续发展，以严苛标准为全球 500 强企业及顶级文博出版物护航",
    },
  ],
}

/**
 * 10. 印后表面特种工艺展台 (Surface Finishes Showcase)
 */
export const surfaceFinishesShowcaseBlock: VariableFieldType = {
  name: "surface_finishes_showcase",
  label: "10. 表面特种工艺 (Surface Finishes Showcase)",
  widget: "object",
  summary: "Surface Finishes: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: false,
      i18n: true,
      default: "印后特种表面增效与触感工艺",
    },
    {
      label: "区块副标题 / 说明",
      name: "section_subtitle",
      widget: "text",
      required: false,
      i18n: true,
      default: "从光学折射到指尖微米触感，诚铭印刷以工业级精工呈现特种纸张与工艺碰撞的无限可能",
    },
  ],
}

/**
 * 11. 居中全流程工况视频播放器 (Centered Video Player)
 */
export const centeredVideoBlock: VariableFieldType = {
  name: "centered_video",
  label: "11. 居中全流程视频 (Centered Video Player)",
  widget: "object",
  summary: "Video: {{fields.title}}",
  fields: [
    {
      label: "视频主标题",
      name: "title",
      widget: "string",
      required: false,
      i18n: true,
      default: "诚铭印刷 · 工业级全流程生产实况展播",
    },
    {
      label: "视频副标题 / 简介",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
      default: "近距离观摩从数字化印前校色、德国海德堡八色机微米胶印到马天尼全自动联动精装成型全景",
    },
    {
      label: "视频 MP4 地址 (留空默认加载本地车间实况)",
      name: "video_url",
      widget: "string",
      required: false,
      i18n: "duplicate",
      hint: "可输入云端 MP4 直链或 @/assets/media/... 本地路径",
    },
    {
      label: "视频封面图 (Poster)",
      name: "poster",
      widget: "image",
      required: false,
      i18n: "duplicate",
    },
  ],
}

/**
 * 12. 优秀标杆项目展示区块 (Featured Projects Showcase)
 */
export const featuredProjectsBlock: VariableFieldType = {
  name: "featured_projects",
  label: "12. 优秀标杆项目 (Featured Projects Showcase)",
  widget: "object",
  summary: "Featured Projects: {{fields.section_title}}",
  fields: [
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: false,
      i18n: true,
      default: "精选标杆项目与卓越交付案例",
    },
    {
      label: "区块副标题 / 说明",
      name: "section_subtitle",
      widget: "text",
      required: false,
      i18n: true,
      default:
        "深入解析诚铭印刷为华为、大疆、故宫文保、北京环球影城等顶级品牌与文博机构打造的高端出版物与定制包装全案",
    },
    {
      label: "展示案例数量 (Limit)",
      name: "limit",
      widget: "number",
      required: false,
      value_type: "int",
      min: 1,
      max: 12,
      default: 3,
    },
  ],
}

/**
 * 13. 精选产品工艺样品区块 (Featured Products)
 */
export const featuredProductsBlock: VariableFieldType = {
  name: "featured_products",
  label: "13. 精选工艺样品 (Featured Products)",
  widget: "object",
  summary: "Featured Products: {{fields.section_title}}",
  fields: [
    {
      label: "顶部标签 (Badge)",
      name: "badge",
      widget: "string",
      required: false,
      i18n: true,
      default: "产品工艺体系",
    },
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: false,
      i18n: true,
      default: "精选出版物画册与特种包装",
    },
    {
      label: "区块副标题 / 说明",
      name: "section_subtitle",
      widget: "text",
      required: false,
      i18n: true,
      default:
        "涵盖精装书籍、无线胶装、PUR耐候高强度胶订、精品礼盒及特种特异型工艺成品。",
    },
    {
      label: "展示数量 (Limit)",
      name: "limit",
      widget: "number",
      required: false,
      value_type: "int",
      min: 1,
      max: 12,
      default: 4,
    },
    {
      label: "查看全部链接文本",
      name: "view_all_text",
      widget: "string",
      required: false,
      i18n: true,
      default: "查看全部 200+ 款工艺样品 →",
    },
    {
      label: "查看全部跳转链接",
      name: "view_all_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
      default: "/products",
    },
  ],
}

/**
 * 14. 车间核心重型设备区块 (Featured Machines)
 */
export const featuredMachinesBlock: VariableFieldType = {
  name: "featured_machines",
  label: "14. 车间核心装备 (Featured Machines)",
  widget: "object",
  summary: "Featured Machines: {{fields.section_title}}",
  fields: [
    {
      label: "顶部标签 (Badge)",
      name: "badge",
      widget: "string",
      required: false,
      i18n: true,
      default: "现代制造装备",
    },
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: false,
      i18n: true,
      default: "德日重型胶印与全自动后道联动线",
    },
    {
      label: "区块副标题 / 说明",
      name: "section_subtitle",
      widget: "text",
      required: false,
      i18n: true,
      default:
        "车间核心在役海德堡速霸、小森轮转机与瑞士马天尼胶装线，保障工业级交付。",
    },
    {
      label: "展示数量 (Limit)",
      name: "limit",
      widget: "number",
      required: false,
      value_type: "int",
      min: 1,
      max: 9,
      default: 3,
    },
    {
      label: "查看全部链接文本",
      name: "view_all_text",
      widget: "string",
      required: false,
      i18n: true,
      default: "查看全部车间机组 →",
    },
    {
      label: "查看全部跳转链接",
      name: "view_all_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
      default: "/machines",
    },
  ],
}

/**
 * 15. 技术专栏与行业洞察区块 (Latest Articles)
 */
export const latestArticlesBlock: VariableFieldType = {
  name: "latest_articles",
  label: "15. 技术专栏与深度 (Latest Articles)",
  widget: "object",
  summary: "Latest Articles: {{fields.section_title}}",
  fields: [
    {
      label: "顶部标签 (Badge)",
      name: "badge",
      widget: "string",
      required: false,
      i18n: true,
      default: "技术专栏",
    },
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: false,
      i18n: true,
      default: "印刷前沿工艺与行业深度洞察",
    },
    {
      label: "区块副标题 / 说明",
      name: "section_subtitle",
      widget: "text",
      required: false,
      i18n: true,
      default:
        "汇集资深印务工程师针对纸浆行情、色彩管理体系与印前规范的技术解读。",
    },
    {
      label: "展示数量 (Limit)",
      name: "limit",
      widget: "number",
      required: false,
      value_type: "int",
      min: 1,
      max: 9,
      default: 3,
    },
    {
      label: "查看全部链接文本",
      name: "view_all_text",
      widget: "string",
      required: false,
      i18n: true,
      default: "查看更多技术文章 →",
    },
    {
      label: "查看全部跳转链接",
      name: "view_all_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
      default: "/insight",
    },
  ],
}

/**
 * 联络与询盘表单区块 (Contact Section)
 */
export const contactSectionBlock: VariableFieldType = {
  name: "contact_section",
  label: "联络与咨询表单 (Contact Section)",
  widget: "object",
  summary: "Contact: {{fields.section_title}}",
  fields: [
    {
      label: "顶部标签 (Badge)",
      name: "badge",
      widget: "string",
      required: false,
      i18n: true,
      default: "联系我们",
    },
    {
      label: "区块主标题",
      name: "section_title",
      widget: "string",
      required: true,
      i18n: true,
      default: "与诚铭资深印艺顾问即时沟通",
    },
    {
      label: "区块副标题 / 说明",
      name: "section_subtitle",
      widget: "text",
      required: false,
      i18n: true,
      default:
        "无论您需要大宗精装出版物报价、特种包装打样还是工艺咨询，请随时填写表单或直接联络我们。",
    },
    {
      label: "商务邮箱 (Email)",
      name: "email",
      widget: "string",
      required: false,
      i18n: true,
      default: "contact@chengmingprint.com",
    },
    {
      label: "邮箱说明",
      name: "email_desc",
      widget: "string",
      required: false,
      i18n: true,
      default: "工务工程团队 2 小时极速答复",
    },
    {
      label: "在线客服标题 (Live Chat Title)",
      name: "live_chat_title",
      widget: "string",
      required: false,
      i18n: true,
      default: "在线咨询",
    },
    {
      label: "在线客服说明",
      name: "live_chat_desc",
      widget: "string",
      required: false,
      i18n: true,
      default: "专属印务顾问 1 对 1 工艺选型",
    },
    {
      label: "在线客服链接",
      name: "live_chat_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
      default: "/help",
    },
    {
      label: "厂区地址 (Office HQ)",
      name: "office_address",
      widget: "string",
      required: false,
      i18n: true,
      default: "广东省佛山市南海区诚铭现代工业智造园 1-3 号厂区",
    },
    {
      label: "厂区地图导航链接",
      name: "office_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
      default: "https://maps.google.com/?q=Foshan+Chengming+Printing",
    },
    {
      label: "客服专线电话 (Phone)",
      name: "phone",
      widget: "string",
      required: false,
      i18n: true,
      default: "+86 (757) 8888-6666",
    },
    {
      label: "服务时间说明",
      name: "phone_hours",
      widget: "string",
      required: false,
      i18n: true,
      default: "周一至周六 08:30 - 18:00 (GMT+8)",
    },
    {
      label: "右侧表单标题",
      name: "form_title",
      widget: "string",
      required: false,
      i18n: true,
      default: "在线留言 / 业务咨询",
    },
    {
      label: "右侧表单说明",
      name: "form_description",
      widget: "text",
      required: false,
      i18n: true,
      default: "填写下方表单，我们的资深工务工程师将在 2 小时内响应并提供工艺建议。",
    },
  ],
}

export const dynamicBlocksTypes: VariableFieldType[] = [
  ...editorialBlocksTypes,
  contactSectionBlock,
  heroSectionBlock,
  featuresGridBlock,
  processStepsBlock,
  statsCounterBlock,
  faqAccordionBlock,
  richTextBlock,
  galleryShowcaseBlock,
  ctaBannerBlock,
  certificationsShowcaseBlock,
  surfaceFinishesShowcaseBlock,
  centeredVideoBlock,
  featuredProjectsBlock,
  featuredProductsBlock,
  featuredMachinesBlock,
  latestArticlesBlock,
]

/**
 * 通用页面表单字段定义 (Reusable Page Fields)
 */
export const pageFields: Field[] = [
  {
    label: "页面标题 (Page Title)",
    name: "title",
    widget: "string",
    required: true,
    i18n: true,
    hint: "例如：诚铭印刷主页、关于诚铭、工厂环境与品控、联系我们",
  },
  {
    label: "页面标识 (Slug)",
    name: "slug",
    widget: "string",
    required: true,
    i18n: "duplicate",
    hint: "例如：home, about-us, contact 等访问路径，必须唯一",
  },
  {
    label: "最近修改时间 (Updated At)",
    name: "updated_at",
    widget: "datetime",
    required: false,
    i18n: "duplicate",
    hint: "页面最近修改时间，后台默认按此时间倒序排列",
  },
  {
    label: "页面描述 (Description)",
    name: "description",
    widget: "text",
    required: false,
    i18n: true,
    hint: "用于 SEO 摘要或页面引言",
  },
  {
    label: "动态组件区块构建器 (Dynamic Page Blocks)",
    name: "blocks",
    widget: "list",
    required: false,
    i18n: true,
    hint: "在此自由添加、排序或删除页面组件（如 Hero、优势网格、实力数据、FAQ 等）",
    types: dynamicBlocksTypes,
  },
  seoObjectField,
  {
    label: "页面补充正文 (Markdown Body)",
    name: "body",
    widget: "markdown",
    required: false,
    i18n: true,
    hint: "可选的通用补充正文区域",
  },
]

/**
 * 核心固定单页集合 (Core Fixed Pages - File Collection)
 * 包含：首页、关于我们、联系我们、服务条款、隐私政策
 * 采用固定单文件集合建模，防止编辑者误删或改动关键访问路径
 */
export const pagesCollection: Collection = {
  name: "pages",
  label: "核心页面 (Core Pages)",
  icon: "Web_Stories",
  description: "系统固定单页面（首页、关于、联系、服务条款、隐私政策），不可随意删除或重命名路径",
  i18n: true,
  files: [
    {
      name: "home",
      label: "首页 (Home)",
      file: "src/content/pages/{{locale}}/home.md",
      format: "yaml-frontmatter",
      i18n: true,
      fields: pageFields,
    },
    {
      name: "about_us",
      label: "关于我们 (About Us)",
      file: "src/content/pages/{{locale}}/about-us.md",
      format: "yaml-frontmatter",
      i18n: true,
      fields: pageFields,
    },
    {
      name: "contact",
      label: "联系我们 (Contact Us)",
      file: "src/content/pages/{{locale}}/contact.md",
      format: "yaml-frontmatter",
      i18n: true,
      fields: pageFields,
    },
    {
      name: "terms",
      label: "服务条款 (Terms of Service)",
      file: "src/content/pages/{{locale}}/terms.md",
      format: "yaml-frontmatter",
      i18n: true,
      fields: pageFields,
    },
    {
      name: "privacy",
      label: "隐私政策 (Privacy Policy)",
      file: "src/content/pages/{{locale}}/privacy.md",
      format: "yaml-frontmatter",
      i18n: true,
      fields: pageFields,
    },
  ],
}

// 别名兼容
export const pagesFixedCollection = pagesCollection

/**
 * 通用多页面集合 (Common Dynamic Pages - Entry Collection)
 * 对应目录：src/content/pages_common
 * 支持编辑者自由新建、发布任意多个自定义页面（如落地页、专题活动页等）
 */
export const pagesCommonCollection: Collection = {
  name: "pages_common",
  label: "通用页面 (Common Pages)",
  icon: "Post_Add",
  description: "支持自由新建任意多个通用落地页、品牌专题页等",
  folder: "src/content/pages_common",
  create: true,
  format: "yaml-frontmatter",
  extension: "md",
  i18n: true,
  slug: "{{fields.slug}}",
  summary: "{{fields.title}} (/{{fields.slug}})",
  sortable_fields: {
    fields: ["title", "updated_at", "commit_date"],
    default: {
      field: "updated_at",
      direction: "descending",
    },
  },
  table_columns: [
    "title",
    { field: "slug", label: "页面标识 (Slug)" },
    { field: "updated_at", label: "最近更新 (Updated)" },
    { field: "description", label: "页面描述 (Description)" },
  ],
  fields: pageFields,
}
