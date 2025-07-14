import type { NavigationItem } from '@/constants/navigation'

export const isNavigationItemActive = (
  item: NavigationItem,
  pathname: string,
): boolean => {
  if (typeof item.activePattern === 'function') {
    return item.activePattern(pathname)
  }
  if (typeof item.activePattern === 'string') {
    return pathname === item.activePattern
  }
  return pathname === item.to
}
