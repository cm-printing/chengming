import type { Collection, Field, VariableFieldType } from "@sveltia/cms"
import { seoObjectField } from "./common"
import { editorialBlocksTypes } from "./editorial_blocks"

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
