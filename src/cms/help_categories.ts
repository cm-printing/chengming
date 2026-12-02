import type { Collection } from "@sveltia/cms"
import { seoObjectField } from "./common"

export const helpCategoriesCollection: Collection = {
  name: "help_categories",
  label: "帮助分类 (Help Categories)",
  folder: "src/content/help_categories",
  create: true,
  format: "yaml-frontmatter",
  extension: "md",
  slug: "{{slug}}",
  i18n: true,
  icon: "tab_search",
  table_columns: [
    "title",
    { field: "weight", label: "排序权重 (Weight)" },
    { field: "icon", label: "图标 (Icon)" },
    { field: "description", label: "分类简述 (Description)" },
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
      hint: "帮助中心专栏分类名称（如：印前须知、材质工艺、交付与打样、包装物流）",
    },
    {
      label: "展示权重 / 排序序号 (Weight / Order)",
      name: "weight",
      widget: "number",
      value_type: "int",
      default: 100,
      required: false,
      i18n: "duplicate",
      hint: "数字越小越靠前，用于控制帮助中心分类导航的展现顺序",
    },
    {
      label: "图标标识 (Icon)",
      name: "icon",
      widget: "string",
      default: "HelpCircle",
      required: false,
      i18n: "duplicate",
      hint: "Lucide 图标名（如：FileCheck, Layers, Clock, Truck, HelpCircle）",
    },
    {
      label: "分类简述 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
      hint: "展示在帮助中心首页或栏目顶部，简要介绍该分类涵盖的指导范围",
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
