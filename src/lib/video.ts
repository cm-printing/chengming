/**
 * 视频资源解析工具
 * 在 Astro SSG 模式下，Frontmatter 或组件传入的 `@/assets/...` 本地资源路径
 * 必须通过 Vite 的 `import.meta.glob` 转换为带有内容哈希的静态部署 URL。
 */

const videoAssets = import.meta.glob<string>(
  "/src/assets/**/*.{mp4,webm,ogg,mov}",
  { eager: true, query: "?url", import: "default" }
)

export function resolveVideoSrc(src?: string | null): string | undefined {
  if (!src) return undefined
  if (
    src.startsWith("http://") ||
    src.startsWith("https://")
  ) {
    return src
  }
  let normalized = src
  if (normalized.startsWith("@/assets/")) {
    normalized = normalized.replace("@/assets/", "/src/assets/")
  } else if (normalized.startsWith("src/assets/")) {
    normalized = "/" + normalized
  }
  if (videoAssets[normalized]) {
    return videoAssets[normalized]
  }
  return src
}
