import { getImage } from "astro:assets"
import { resolveImageMetadata, resolveImageSrc } from "./media"
export { resolveImageSrc, resolveImageMetadata } from "./media"

export interface OptimizedImageProps {
  src: string
  srcSet?: string
  width?: number
  height?: number
  format?: string
}

export type ImagePreset =
  | "card-product"
  | "card-article"
  | "card-machine"
  | "banner-hero"
  | "detail-gallery"

export interface GetOptimizedImageOptions {
  src: string
  preset?: ImagePreset
  width?: number
  height?: number
  format?: "webp" | "avif" | "png" | "jpeg"
  quality?: number
}

const PRESET_DIMENSIONS: Record<
  ImagePreset,
  { width: number; height: number }
> = {
  "card-product": { width: 600, height: 400 },
  "card-article": { width: 640, height: 360 },
  "card-machine": { width: 640, height: 400 },
  "banner-hero": { width: 1200, height: 630 },
  "detail-gallery": { width: 960, height: 720 },
}

/**
 * Astro 图片优化处理统一管道
 * 具有异常捕获与离线/慢速网络降级兜底能力，100% 确保 SSG 编译不中断
 */
export async function getImageHelper(
  options: GetOptimizedImageOptions
): Promise<OptimizedImageProps> {
  const { src, preset, format = "webp", quality = 80 } = options
  if (!src) {
    return { src: "/placeholder.svg", width: 600, height: 400 }
  }

  const dims = preset
    ? PRESET_DIMENSIONS[preset]
    : { width: options.width ?? 600, height: options.height ?? 400 }
  const width = options.width ?? dims.width
  const height = options.height ?? dims.height

  // SVG 或 Data URI 不需要 Sharp 处理
  if (src.endsWith(".svg") || src.startsWith("data:")) {
    return { src: resolveImageSrc(src) || src, width, height }
  }

  const resolvedSource = resolveImageMetadata(src) || src

  try {
    const optimized = await getImage({
      src: resolvedSource,
      width,
      height,
      format,
      quality,
      inferSize: true,
    })

    return {
      src: optimized.src,
      srcSet: optimized.srcSet?.attribute,
      width: optimized.attributes.width
        ? Number(optimized.attributes.width)
        : width,
      height: optimized.attributes.height
        ? Number(optimized.attributes.height)
        : height,
      format,
    }
  } catch (_error) {
    // 降级兜底返回带哈希/占位静态 URL，确保永远不会泄漏未解析的 @/assets 原始相对路径
    return {
      src: resolveImageSrc(src) || "/placeholder.svg",
      width,
      height,
    }
  }
}

/**
 * 无障碍 alt 文本净化函数
 * 消除 Astro DevToolbar 中 a11y-img-redundant-alt 规则拦截的冗余词（image, picture, photo, 图片, 照片）
 */
export function cleanAltText(alt?: string | null, fallback = ""): string {
  const raw = (alt && alt.trim().length > 0 ? alt : fallback).trim()
  if (!raw) return ""

  // 过滤单独出现的 image, picture, photo (不区分大小写) 以及中文 图片、照片
  const cleaned = raw
    .replace(/\b(?:image|picture|photo)\b/gi, "")
    .replace(/(?:图片|照片)/g, "")
    .replace(/\s{2,}/g, " ")
    .trim()

  return cleaned.length > 0
    ? cleaned
    : fallback.replace(/\b(?:image|picture|photo)\b/gi, "").trim()
}
