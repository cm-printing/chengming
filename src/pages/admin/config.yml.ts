import { stringify } from "yaml"
import { settingsCollection } from "@/cms/settings"
import {
  pagesCollection,
  pagesCommonCollection,
} from "@/cms/pages"
import { productprojectsCollection } from "@/cms/product_projects"
import { productsCollection } from "@/cms/products"
import { machinesCollection } from "@/cms/machines"
import { articlesCollection } from "@/cms/articles"
import { articleCategoriesCollection } from "@/cms/article_categories"
import { productCategoriesCollection } from "@/cms/product_categories"
import { machineCategoriesCollection } from "@/cms/machine_categories"
import { helpArticlesCollection } from "@/cms/help_articles"
import { helpCategoriesCollection } from "@/cms/help_categories"

export async function GET() {
  const config = {
    backend: {
      name: "github",
      repo: "user/repo",
      branch: "main",
    },
    site_url: "https://www.chengmingprint.com",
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

  // 附带 JSON Schema 头声明，增强编辑器自动补全与静态校验
  const schemaComment =
    "# yaml-language-server: $schema=https://unpkg.com/@sveltia/cms/schema/sveltia-cms.json\n"
  const yamlString = schemaComment + stringify(config)

  return new Response(yamlString, {
    headers: {
      "Content-Type": "text/yaml; charset=utf-8",
    },
  })
}
