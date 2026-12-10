export const TOP_DARK_HERO_BLOCK_TYPES = new Set<string>([
  "hero_image_banner",
  "hero_video_banner",
])

export function hasTopDarkHeroBanner(blocks?: any[] | null): boolean {
  if (!Array.isArray(blocks) || blocks.length === 0) return false
  const firstType = blocks[0]?.type
  return Boolean(firstType) && TOP_DARK_HERO_BLOCK_TYPES.has(firstType)
}
