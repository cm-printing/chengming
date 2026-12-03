import { resolveNavUrl, type MenuItem } from "@/lib/nav"

/**
 * 归一化路径（剥离前导 /zh 或 /en 前缀与末尾斜杠），用于精准激活态匹配
 */
export function normalizeRoutePath(path: string): string {
  const stripped = path.replace(/^\/(?:zh|en)(?=\/|$)/, "") || "/"
  return stripped.length > 1 ? stripped.replace(/\/+$/, "") : stripped
}

/**
 * 判断当前路由是否命中目标路径（含子路由归属）
 */
export function isNavPathActive(
  currentPath: string,
  targetPath: string
): boolean {
  const normalizedCurrent = normalizeRoutePath(currentPath)
  const cleanTarget =
    targetPath.length > 1 ? targetPath.replace(/\/+$/, "") : targetPath
  if (cleanTarget === "/") return normalizedCurrent === "/"
  return (
    normalizedCurrent === cleanTarget ||
    normalizedCurrent.startsWith(`${cleanTarget}/`)
  )
}

/**
 * 判断顶栏某菜单项（含其子项路径，如 Company 下的 /machines、/factory-vr）是否处于当前激活态
 */
export function isMenuItemActive(currentPath: string, item: MenuItem): boolean {
  if (item.type === "single_link") {
    return isNavPathActive(currentPath, item.url)
  }
  if (isNavPathActive(currentPath, item.base_path)) {
    return true
  }
  return item.sub_menu.some((sub) =>
    isNavPathActive(currentPath, resolveNavUrl(sub, item.base_path))
  )
}

/**
 * 获取菜单项对应的主目标路径
 */
export function getMenuItemTargetPath(item: MenuItem): string {
  return item.type === "single_link" ? item.url : item.base_path
}
