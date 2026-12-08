import type { CmsConfig } from "@sveltia/cms"
import { settingsCollection } from "./settings"
import { pagesCollection, pagesCommonCollection } from "./pages"
import { productsCollection } from "./products"
import { productprojectsCollection } from "./product_projects"
import { productCategoriesCollection } from "./product_categories"
import { machinesCollection } from "./machines"
import { machineCategoriesCollection } from "./machine_categories"
import { articlesCollection } from "./articles"
import { articleCategoriesCollection } from "./article_categories"
import { helpArticlesCollection } from "./help_articles"
import { helpCategoriesCollection } from "./help_categories"

export const config: CmsConfig = {
  backend: {
    name: "github",
    repo: "cm-printing/chengming",
    branch: "main",
  },
  site_url: "https://www.chengmingprinting.com",
  media_folder: "/src/assets/media",
  public_folder: "@/assets/media",

  // 媒体资源优化与安全命名：防止中文文件名乱码断链
  media_libraries: {
    default: {
      config: {
        slugify_filename: true,
      },
    },
  },

  // 全局 Slug 生成规范（SEO 友好）
  slug: {
    encoding: "unicode",
    clean_accents: true,
    sanitize_replacement: "-",
    trim: true,
    lowercase: true,
    maxlength: 100,
  },

  // 关键配置：防止 Zod 验证空的可选字段时报错
  output: {
    omit_empty_optional_fields: true,
  },
  i18n: {
    structure: "multiple_folders",
    locales: ["zh", "en"],
    default_locale: "en",
  },
  // 在这里导入所有模块化集合
  collections: [
    settingsCollection,
    { divider: true },
    pagesCollection,
    pagesCommonCollection,
    { divider: true },
    productsCollection,
    productprojectsCollection,
    productCategoriesCollection,
    { divider: true },
    machinesCollection,
    machineCategoriesCollection,
    { divider: true },
    articlesCollection,
    articleCategoriesCollection,
    { divider: true },
    helpArticlesCollection,
    helpCategoriesCollection,
  ],
}
