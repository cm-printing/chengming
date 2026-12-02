import type { Collection } from "@sveltia/cms"
import { seoObjectField } from "./common"

export const productCategoriesCollection: Collection = {
  name: "product_categories",
  label: "产品分类 (Product Categories)",
  folder: "src/content/product_categories",
  create: true,
  format: "yaml-frontmatter",
  extension: "md",
  slug: "{{slug}}",
  i18n: true,
  icon: "tab_search",
  table_columns: [
    "title",
    { field: "weight", label: "排序权重 (Weight)" },
    { field: "description", label: "分类描述 (Description)" },
  ],
  sortable_fields: {
    fields: ["title", "weight", "commit_date"],
    default: {
      field: "weight",
      direction: "ascending",
    },
  },
  fields: [
    {
      label: "分类名称 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
      hint: "输入展示给用户看的产品装订分类名称（如：精装画册、无线胶装）",
    },
    {
      label: "展示权重 / 排序序号 (Weight / Order)",
      name: "weight",
      widget: "number",
      value_type: "int",
      default: 100,
      required: false,
      i18n: "duplicate",
      hint: "数字越小越靠前，用于控制导航及网站分类列表展现次序",
    },
    {
      label: "分类封面图 / Banner (Cover)",
      name: "cover",
      widget: "object",
      required: false,
      i18n: true,
      fields: [
        {
          label: "图片文件",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "Alt 替代文本",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
    {
      label: "分类描述 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
      hint: "展示在分类落地页顶部，用于概述该类装订方式的工艺特色与应用场景",
    },
    {
      label: "详细介绍 (Body)",
      name: "body",
      widget: "markdown",
      required: false,
      i18n: true,
    },
    seoObjectField,
  ],
}
