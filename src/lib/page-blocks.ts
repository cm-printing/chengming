export const EDITORIAL_FULL_WIDTH_BLOCK_TYPES = new Set<string>([
  "hero_image_banner",
  "hero_video_banner",
  "hero_staggered_cards",
  "hero_hanging_gallery",
  "hero_mosaic_bento",
  "feature_accordion_image",
  "gallery_title_accordion",
  "projects_kpi_columns",
  "coverflow_picker_wheel",
  "feature_matrix_bento",
  "feature_two_up_dots",
  "feature_icon_tabs",
  "feature_crosshair_carousel",
  "feature_vertical_tabs",
  "feature_stats_video_split",
  "feature_mask_cards",
  "feature_carousel_split",
  "feature_asymmetric_bento",
  "factory_gallery_marquee",
])

export const TOP_DARK_HERO_BLOCK_TYPES = new Set<string>([
  "hero_image_banner",
  "hero_video_banner",
])

export function hasFullWidthEditorialBlocks(blocks?: any[] | null): boolean {
  if (!Array.isArray(blocks) || blocks.length === 0) return false
  return blocks.some(
    (block) =>
      Boolean(block?.type) && EDITORIAL_FULL_WIDTH_BLOCK_TYPES.has(block.type)
  )
}

export function hasTopDarkHeroBanner(blocks?: any[] | null): boolean {
  if (!Array.isArray(blocks) || blocks.length === 0) return false
  const firstType = blocks[0]?.type
  return Boolean(firstType) && TOP_DARK_HERO_BLOCK_TYPES.has(firstType)
}
