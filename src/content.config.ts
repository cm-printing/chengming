import { defineCollection } from "astro:content"
import { z } from "astro/zod"
import { glob } from "astro/loaders"

export const seoSchema = z
  .object({
    title: z.string().optional(),
    description: z.string().optional(),
    og_image: z.string().optional(),
    canonical_url: z.string().optional(),
    no_index: z.boolean().optional(),
  })
  .optional()

const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    category: z.string(),
    project: z.string().optional(),
    sku: z.string().optional(),
    updated_at: z.coerce.date().optional().nullable(),
    brand: z.string().optional().default("诚铭印刷"),
    inquiry_status: z.string().optional(),
    tags: z.array(z.string()).optional(),
    cover: z.object({
      image: z.string(),
      alt: z.string(),
    }),
    gallery: z
      .array(
        z.object({
          image: z.string(),
          alt: z.string().optional(),
        })
      )
      .default([]),
    video: z
      .object({
        src: z.string().optional(),
        title: z.string().optional(),
      })
      .optional()
      .nullable(),
    specs: z
      .object({
        dimensions: z.string().optional(),
        cover_finish: z.string().optional(),
        cover_paper: z.string().optional(),
        inner_paper: z.string().optional(),
        binding: z.string().optional(),
        page_count: z.number().optional(),
        custom_specs: z
          .union([
            z.array(
              z.object({
                label: z.string(),
                value: z.string(),
              })
            ),
            z.record(z.string(), z.string()),
          ])
          .optional()
          .nullable(),
      })
      .optional(),
    seo: seoSchema,
  }),
})

const product_categories = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/product_categories",
  }),
  schema: z.object({
    title: z.string(),
    weight: z.number().optional().default(100),
    cover: z
      .object({
        image: z.string(),
        alt: z.string().optional(),
      })
      .optional(),
    description: z.string().optional(),
    seo: seoSchema,
  }),
})

const product_projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/product_projects" }),
  schema: z.object({
    title: z.string(),
    category: z.string().optional(),
    status: z.string().optional(),
    client: z.string().optional(),
    year: z.number().optional(),
    weight: z.number().optional().default(100),
    updated_at: z.coerce.date().optional().nullable(),
    cover: z
      .object({
        image: z.string(),
        alt: z.string().optional(),
      })
      .optional(),
    description: z.string().optional(),
    seo: seoSchema,
  }),
})

const machines = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/machines" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    category: z.string(),
    brand: z.string().optional(),
    tags: z.array(z.string()).optional(),
    for_sale: z.boolean().optional().default(false),
    updated_at: z.coerce.date().optional().nullable(),
    cover: z.object({
      image: z.string(),
      alt: z.string(),
    }),
    gallery: z
      .array(
        z.object({
          image: z.string(),
          alt: z.string().optional(),
        })
      )
      .default([]),
    video: z
      .object({
        src: z.string().optional().nullable(),
        title: z.string().optional().nullable(),
      })
      .optional()
      .nullable(),
    specs: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .min(4)
      .optional()
      .nullable(),
    seo: seoSchema,
  }),
})

const machine_categories = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/machine_categories",
  }),
  schema: z.object({
    title: z.string(),
    weight: z.number().optional().default(100),
    cover: z
      .object({
        image: z.string(),
        alt: z.string().optional(),
      })
      .optional()
      .nullable(),
    description: z.string().optional(),
    seo: seoSchema,
  }),
})

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    tags: z.array(z.string()).optional(),
    date: z.coerce.date(),
    date_modified: z.coerce.date().optional(),
    author: z.string().optional(),
    draft: z.boolean().optional().default(false),
    is_hot: z.boolean().optional().default(false),
    cover: z.object({
      image: z.string(),
      alt: z.string(),
    }),
    description: z.string().optional(),
    seo: seoSchema,
  }),
})

const article_categories = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/article_categories",
  }),
  schema: z.object({
    title: z.string(),
    weight: z.number().optional().default(100),
    cover: z
      .object({
        image: z.string(),
        alt: z.string().optional(),
      })
      .optional(),
    description: z.string().optional(),
    seo: seoSchema,
  }),
})

const settings = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/settings" }),
  schema: z.record(z.string(), z.any()),
})

const pages = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/pages",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    updated_at: z.coerce.date().optional().nullable(),
    description: z.string().optional(),
    blocks: z.array(z.record(z.string(), z.any())).optional().default([]),
    seo: seoSchema,
  }),
})

const pages_common = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/pages_common",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    updated_at: z.coerce.date().optional().nullable(),
    description: z.string().optional(),
    blocks: z.array(z.record(z.string(), z.any())).optional().default([]),
    seo: seoSchema,
  }),
})

const help_categories = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/help_categories",
  }),
  schema: z.object({
    title: z.string(),
    weight: z.number().optional().default(100),
    icon: z.string().optional().default("HelpCircle"),
    description: z.string().optional(),
    seo: seoSchema,
  }),
})

const help_articles = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/help_articles",
  }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    weight: z.number().optional().default(100),
    updated_at: z.coerce.date().optional().nullable(),
    is_faq: z.boolean().optional().default(false),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
    seo: seoSchema,
  }),
})

export const collections = {
  products,
  product_categories,
  product_projects,
  machines,
  machine_categories,
  articles,
  article_categories,
  settings,
  pages,
  pages_common,
  help_categories,
  help_articles,
}
