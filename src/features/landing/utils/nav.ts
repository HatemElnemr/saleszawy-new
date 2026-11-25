import type { LayoutNavItem, ResolvedNavLink } from "@/types/layout";
import { NAV_LINKS, type NavLink } from "@/config/site";

export function normalizeNavItems(
  apiItems: LayoutNavItem[] | undefined,
  fallbackLinks: NavLink[] = NAV_LINKS
): ResolvedNavLink[] {
  if (apiItems && apiItems.length > 0) {
    return apiItems
      .filter((item): item is LayoutNavItem & { url: string } =>
        Boolean(item.url)
      )
      .map((item) => ({
        key: item.id,
        label: item.label,
        href: item.url,
        newTab: item.new_tab,
      }));
  }

  return fallbackLinks.map((link, index) => ({
    key: `${link.href}-${index}`,
    label: link.label,
    href: link.href,
    newTab: false,
  }));
}