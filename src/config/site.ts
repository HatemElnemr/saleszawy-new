// Site-wide configuration and external contact links
const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://saleszawy.com";

export const SITE_URL = new URL(configuredSiteUrl).origin;
export const WHATSAPP_NUMBER = "201212020075";
export const WHATSAPP_DISPLAY = "+20 121 202 0075";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const REGISTER_URL = "https://app.saleszawy.com/register-company";
export const LOGIN_URL = "https://app.saleszawy.com/login";

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "الرئيسية" },
  { href: "/features", label: "المميزات" },
  { href: "/pricing", label: "الأسعار" },
  { href: "/docs", label: "التوثيق" },
  { href: "/blog", label: "المدونة" },
  { href: "/about", label: "من نحن" },
];
