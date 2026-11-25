export type LayoutNavKind = "link" | "button" | "text";

export type LayoutActionVariant = "ghost" | "primary";

export interface LayoutBrand {
  name: string;
  text: string;
  badge: string | null;
  logo: string | null;
  url: string;
}

export interface LayoutNavItem {
  id: number;
  label: string;
  url: string | null;
  kind: LayoutNavKind | (string & {});
  variant: LayoutActionVariant | (string & {}) | null;
  new_tab: boolean;
  children: LayoutNavItem[];
}

export interface LayoutHeader {
  brand: LayoutBrand;
  links: LayoutNavItem[];
  actions: LayoutNavItem[];
}

export interface LayoutFooterColumn {
  key: string;
  title: string;
  items: LayoutNavItem[];
}

export interface LayoutFloatingCta {
  label: string;
  url: string;
}

export interface LayoutSocialLink {
  name?: string;
  label?: string;
  url: string;
  icon?: string | null;
}

export interface LayoutFooter {
  brand: LayoutBrand;
  description: string;
  columns: LayoutFooterColumn[];
  socials: LayoutSocialLink[];
  copyright: string;
  back_to_top_label: string;
  floating_cta: LayoutFloatingCta;
}

export interface LayoutConfigResponse {
  header: LayoutHeader;
  footer: LayoutFooter;
}

export interface LayoutApiEnvelope {
  data: LayoutConfigResponse;
}

export interface ResolvedNavLink {
  key: string | number;
  label: string;
  href: string;
  newTab: boolean;
}