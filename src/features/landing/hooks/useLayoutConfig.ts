"use client";

import { useQuery } from "@tanstack/react-query";
import { getLayoutConfig, queryKeys } from "@/lib/api";
import { NAV_LINKS, WHATSAPP_URL } from "@/config/site";
import type { LayoutConfigResponse, LayoutNavItem } from "@/types/layout";

const FALLBACK_NAV_LINKS: LayoutNavItem[] = NAV_LINKS.map((link, index) => ({
  id: index + 1,
  label: link.label,
  url: link.href,
  kind: "link",
  variant: null,
  new_tab: false,
  children: [],
}));

/**
 * Static header actions. They use the exact same LayoutNavItem shape as the
 * backend response so both paths render through the same HeaderActions UI.
 */
export const FALLBACK_HEADER_ACTIONS: LayoutNavItem[] = [
  {
    id: 101,
    label: "إنشاء حساب",
    url: "/register",
    kind: "button",
    variant: "primary",
    new_tab: false,
    children: [],
  },
  {
    id: 102,
    label: "تسجيل الدخول",
    url: "/login",
    kind: "button",
    variant: "ghost",
    new_tab: false,
    children: [],
  },
];

/** Prefer backend actions; fall back to the static ones when unusable. */
export function resolveHeaderActions(
  apiActions: LayoutNavItem[] | undefined,
): LayoutNavItem[] {
  if (!apiActions || apiActions.length === 0) return FALLBACK_HEADER_ACTIONS;

  const usableActions = apiActions.filter((action) => Boolean(action.url));
  return usableActions.length > 0 ? usableActions : FALLBACK_HEADER_ACTIONS;
}

const FALLBACK_LAYOUT: LayoutConfigResponse = {
  header: {
    brand: {
      name: "سيلزواي Saleszawy",
      text: "سيلزواي",
      badge: "v2.0 AI",
      logo: null,
      url: "/",
    },
    links: FALLBACK_NAV_LINKS,
    actions: FALLBACK_HEADER_ACTIONS,
  },
  footer: {
    brand: {
      name: "سيلزواي Saleszawy",
      text: "سيلزواي",
      badge: "v2.0 AI",
      logo: null,
      url: "/",
    },
    description:
      "نظام تشغيل المبيعات الأذكى للشركات لإدارة مسارات العملاء، أتمتة الواتساب، والتحليلات اللحظية.",
    columns: [],
    socials: [],
    copyright: "© 2026 سيلزواي Saleszawy. جميع الحقوق محفوظة.",
    back_to_top_label: "العودة للأعلى",
    floating_cta: {
      label: "تواصل مع مستشار المبيعات",
      url: WHATSAPP_URL,
    },
  },
};

export function useLayoutConfig() {
  return useQuery({
    queryKey: queryKeys.layout.all,
    queryFn: ({ signal }) => getLayoutConfig({ signal }),
    placeholderData: FALLBACK_LAYOUT,
    staleTime: 1000 * 60 * 15,
  });
}