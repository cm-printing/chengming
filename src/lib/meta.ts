export type Lang = "zh" | "en"

/**
 * 分解 entry.id 为语言与 slug
 * 例: "zh/hardcover" => { lang: "zh", slug: "hardcover" }
 */
export function parseEntryId(id: string): { lang: Lang; slug: string } {
  const parts = id.split("/")
  const lang = parts[0] === "en" ? "en" : "zh"
  const slug = parts.slice(1).join("/")
  return { lang, slug }
}
