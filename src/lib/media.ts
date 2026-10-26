/**
 * 静态媒体资源解析工具 (Image & Video Media Resolver)
 * 遵循 AGENTS.md RULE 3.2: 本地媒体（视频、图片）在 Markdown Frontmatter 或 CMS 设置中使用 `@/assets/...` 别名时，
 * 严禁直接赋值给原生 HTML 标签的 `src`。
 * 必须通过 Vite 的 `import.meta.glob` 转换为带有内容哈希的静态部署 URL。
 */

export { resolveVideoSrc } from "./video"

const imageAssets = import.meta.glob<string>(
  "/src/assets/**/*.{png,jpg,jpeg,webp,svg,gif,avif}",
  { eager: true, query: "?url", import: "default" }
)

const imageMetadataGlob = import.meta.glob<{ default: any }>(
  "/src/assets/**/*.{png,jpg,jpeg,webp,avif,gif}",
  { eager: true }
)

/**
 * 将本地资产路径（如 `@/assets/media/诚铭-logo.png` 或 `/src/assets/...`）
 * 解析为 Vite 生产构建后的带哈希公开 URL
 */
export function resolveImageSrc(src?: string | null): string | undefined {
  if (!src) return undefined
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src
  }

  let normalized = src.trim()
  if (normalized.startsWith("@/assets/")) {
    normalized = normalized.replace("@/assets/", "/src/assets/")
  } else if (normalized.startsWith("src/assets/")) {
    normalized = "/" + normalized
  } else if (normalized.startsWith("/assets/")) {
    normalized = "/src" + normalized
  }

  if (imageAssets[normalized]) {
    return imageAssets[normalized]
  }

  return src
}

/**
 * 解析本地图片为 Astro <Image> 或 <Picture> 所需的 ImageMetadata 对象
 * 若为远程图片或已解析对象则原样返回
 */
export function resolveImageMetadata(src?: string | null): any {
  if (!src) return undefined
  if (
    typeof src !== "string" ||
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src
  }

  let normalized = src.trim()
  if (normalized.startsWith("@/assets/")) {
    normalized = normalized.replace("@/assets/", "/src/assets/")
  } else if (normalized.startsWith("src/assets/")) {
    normalized = "/" + normalized
  } else if (normalized.startsWith("/assets/")) {
    normalized = "/src" + normalized
  }

  if (imageMetadataGlob[normalized]?.default) {
    return imageMetadataGlob[normalized].default
  }

  return src
}
