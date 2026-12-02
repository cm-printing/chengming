/**
 * 静态媒体资源解析工具 (Image & Video Media Resolver)
 * 遵循 AGENTS.md RULE 3.2: 本地媒体（视频、图片）在 Markdown Frontmatter 或 CMS 设置中使用 `@/assets/...` 别名时，
 * 严禁直接赋值给原生 HTML 标签的 `src`。
 * 必须通过 Vite 的 `import.meta.glob` 转换为带有内容哈希的静态部署 URL。
 */

export { resolveVideoSrc } from "./video"

const imageAssets = import.meta.glob<string>(
  "/src/assets/**/*.{png,jpg,jpeg,webp,svg,gif,avif,PNG,JPG,JPEG,WEBP,SVG}",
  { eager: true, query: "?url", import: "default" }
)

const imageMetadataGlob = import.meta.glob<{ default: any }>(
  "/src/assets/**/*.{png,jpg,jpeg,webp,avif,gif,svg,PNG,JPG,JPEG,WEBP,SVG}",
  { eager: true }
)

/**
 * 将本地资产路径（如 `@/assets/media/诚铭-logo.png` 或 `/src/assets/...`）
 * 解析为 Vite 生产构建后的带哈希公开 URL
 */
export function resolveImageSrc(src?: any): string | undefined {
  if (!src) return undefined

  // 支持传入已导入的 ImageMetadata 对象
  if (typeof src === "object" && "src" in src && typeof src.src === "string") {
    return src.src
  }

  if (typeof src !== "string") return undefined

  // 1. 远程绝对路径、Base64 Data URL、Blob 或已被构建的公开静态路径
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("blob:") ||
    src.startsWith("/_astro/") ||
    src.startsWith("/@fs/") ||
    src.startsWith("/@id/") ||
    (src.startsWith("/") &&
      !src.startsWith("/assets/") &&
      !src.startsWith("/src/assets/"))
  ) {
    return src
  }

  let normalized = src.trim().replace(/\\/g, "/")
  if (normalized.startsWith("@/assets/")) {
    normalized = normalized.replace("@/assets/", "/src/assets/")
  } else if (normalized.startsWith("src/assets/")) {
    normalized = "/" + normalized
  } else if (normalized.startsWith("/assets/")) {
    normalized = "/src" + normalized
  }

  // 2. 直接命中未转义路径 (例如生产构建或 ASCII 路径)
  if (imageAssets[normalized]) {
    return imageAssets[normalized]
  }

  // 3. 解码 URL (处理 Vite dev 模式下对中文字符等 URL 编码的场景，如 %E8%AF%9A%E9%93%AD-logo.png)
  try {
    const decoded = decodeURI(normalized)
    if (imageAssets[decoded]) {
      return imageAssets[decoded]
    }
    const encoded = encodeURI(decoded)
    if (imageAssets[encoded]) {
      return imageAssets[encoded]
    }
  } catch {
    // 忽略解码异常
  }

  // 4. 判断 src 是否为已解析好的 Vite 资源 URL (二次传入防护)
  const allAssetUrls = Object.values(imageAssets)
  if (allAssetUrls.includes(src)) {
    return src
  }
  try {
    const decodedSrc = decodeURI(src)
    if (allAssetUrls.some((u) => u === src || decodeURI(u) === decodedSrc)) {
      return src
    }
  } catch {}

  // 严禁将未解析的 @/assets 原始相对路径暴露给客户端 HTML 标签，避免浏览器按页面路径拼装引发 404
  if (normalized.startsWith("/src/assets/") || src.startsWith("@/")) {
    return "/placeholder.svg"
  }

  return src
}

/**
 * 解析本地图片为 Astro <Image> 或 <Picture> 所需的 ImageMetadata 对象
 * 若为远程图片或已解析对象则原样返回
 */
export function resolveImageMetadata(src?: any): any {
  if (!src) return undefined
  if (
    typeof src !== "string" ||
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src
  }

  let normalized = src.trim().replace(/\\/g, "/")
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

  try {
    const decoded = decodeURI(normalized)
    if (imageMetadataGlob[decoded]?.default) {
      return imageMetadataGlob[decoded].default
    }
  } catch {}

  return src
}
