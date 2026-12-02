import type { Field } from "@sveltia/cms"

export const seoObjectField: Field = {
  label: "SEO 与社交分享设置 (SEO & Social)",
  name: "seo",
  widget: "object",
  required: false,
  i18n: true,
  collapsed: true,
  fields: [
    {
      label: "自定义 SEO 标题 (Meta Title)",
      name: "title",
      widget: "string",
      required: false,
      i18n: true,
      hint: "建议 50-60 字符。若留空，前端自动回退至内容标题 + 网站后缀",
    },
    {
      label: "自定义 SEO 描述 (Meta Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
      hint: "建议 120-160 字符。若留空，前端自动回退至内容摘要或正文段落",
    },
    {
      label: "社交分享图 (OG / Social Image)",
      name: "og_image",
      widget: "image",
      required: false,
      i18n: "duplicate",
      hint: "推荐比例 1200x630 (1.91:1)。若留空，前端自动使用封面图",
    },
    {
      label: "规范网址覆盖 (Canonical URL)",
      name: "canonical_url",
      widget: "string",
      required: false,
      i18n: true,
      hint: "留空使用当前页面默认 URL。仅跨页面聚合防降权时指定权威源地址",
    },
    {
      label: "禁止搜索引擎收录 (noindex)",
      name: "no_index",
      widget: "boolean",
      default: false,
      required: false,
      i18n: "duplicate",
      hint: '开启后前端将输出 <meta name="robots" content="noindex" />',
    },
  ],
}
