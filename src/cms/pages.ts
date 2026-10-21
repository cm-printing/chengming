import { seoObjectField } from "./common"

/**
 * 1. 视觉首屏区块 (Hero Section)
 */
export const heroSectionBlock = {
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
export const featuresGridBlock = {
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
export const statsCounterBlock = {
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
export const richTextBlock = {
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
export const galleryShowcaseBlock = {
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
export const processStepsBlock = {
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
export const faqAccordionBlock = {
  name: "faq_accordion",
  label: "7. 常见问题解答 (FAQ Accordion)",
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
      label: "问答清单",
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
}

/**
 * 8. 预约打样与询价 CTA 横幅区块 (CTA Banner)
 */
export const ctaBannerBlock = {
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
export const dynamicBlocksTypes = [
  heroSectionBlock,
  featuresGridBlock,
  statsCounterBlock,
  richTextBlock,
  galleryShowcaseBlock,
  processStepsBlock,
  faqAccordionBlock,
  ctaBannerBlock,
]

/**
 * 普通页面集合 (Pages Collection)
 */
export const pagesCollection = {
  name: "pages",
  label: "普通页面 (Pages)",
  folder: "src/content/pages",
  create: true,
  format: "yaml-frontmatter",
  extension: "md",
  i18n: true,
  icon: "Article",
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
  fields: [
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
  ],
}
