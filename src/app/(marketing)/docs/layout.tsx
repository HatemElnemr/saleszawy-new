'use client'

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LuSparkles, 
  LuHouse, 
  LuBookOpen, 
  LuZap, 
  LuBot, 
  LuUsers, 
  LuMessageSquare, 
  LuChartColumn, 
  LuBell, 
  LuCreditCard, 
  LuSettings, 
  LuPlug, 
  LuCode, 
  LuShield, 
  LuCircleHelp, 
  LuChevronDown, 
  LuChevronLeft,
  LuMenu, 
  LuX 
} from "react-icons/lu";

interface DocsLayoutProps {
  children: React.ReactNode;
}

interface NavChild {
  name: string;
  href: string;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  children?: NavChild[];
}

const navItems: NavItem[] = [
  { name: "البداية", href: "/docs", icon: LuHouse },
  { name: "مقدمة عن سيلزاوي", href: "/docs/introduction", icon: LuBookOpen },
  { 
    name: "البدء السريع", 
    href: "/docs/quickstart", 
    icon: LuZap,
    children: [
      { name: "إنشاء الحساب", href: "/docs/quickstart/register" },
      { name: "إعداد النظام", href: "/docs/quickstart/setup" },
      { name: "أول محادثة مع AI", href: "/docs/quickstart/first-chat" }
    ]
  },
  { 
    name: "مميزات الذكاء الاصطناعي", 
    href: "/docs/ai-features", 
    icon: LuBot,
    children: [
      { name: "البائع الذكي AI", href: "/docs/ai-features/agent" },
      { name: "تحليل المحادثات", href: "/docs/ai-features/analysis" },
      { name: "التوصيات التلقائية", href: "/docs/ai-features/recommendations" }
    ]
  },
  { 
    name: "إدارة العملاء CRM", 
    href: "/docs/crm", 
    icon: LuUsers,
    children: [
      { name: "دليل العملاء", href: "/docs/crm/database" },
      { name: "متابعة الصفقات", href: "/docs/crm/deals" },
      { name: "تقسيم الجمهور", href: "/docs/crm/segments" }
    ]
  },
  { 
    name: "المحادثات والرسائل", 
    href: "/docs/messaging", 
    icon: LuMessageSquare,
    children: [
      { name: "قنوات التواصل", href: "/docs/messaging/channels" },
      { name: "القوالب الجاهزة", href: "/docs/messaging/templates" },
      { name: "الرد التلقائي", href: "/docs/messaging/auto-reply" },
    ]
  },
  { name: "التقارير والتحليلات", href: "/docs/analytics", icon: LuChartColumn },
  { name: "الإشعارات", href: "/docs/notifications", icon: LuBell },
  { name: "خطط الأسعار", href: "/docs/pricing", icon: LuCreditCard },
  { name: "الإعدادات", href: "/docs/settings", icon: LuSettings },
  { 
    name: "التكاملات", 
    href: "/docs/integrations", 
    icon: LuPlug,
    children: [
      { name: "WhatsApp Business", href: "/docs/integrations/whatsapp" },
      { name: "البريد الإلكتروني", href: "/docs/integrations/email" }
    ]
  },
  { name: "واجهة API", href: "/docs/api", icon: LuCode },
  { name: "الأمان والخصوصية", href: "/docs/security", icon: LuShield },
  { name: "الأسئلة الشائعة", href: "/docs/faq", icon: LuCircleHelp },
];

export default function DocsLayout({ children }: DocsLayoutProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="relative container mx-auto flex max-w-[1440px] flex-col pt-[100px] lg:flex-row" dir="rtl">
        
        {/* Desktop Sidebar */}
        <aside className="sticky top-25 z-30 hidden h-[calc(100vh-100px)] w-[280px] shrink-0 overflow-hidden border-l border-border bg-background/50 backdrop-blur-xl lg:block">
          <div className="h-full overflow-y-auto pb-10 px-3">
            <div className="flex h-full flex-col">
              
              {/* Search Widget */}
              <div className="py-4">
                <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-xs text-muted-foreground shadow-sm">
                  <LuSparkles className="text-primary text-sm shrink-0" />
                  <span className="flex-1">ابحث في التوثيق...</span>
                  <div className="rounded border border-border px-1.5 py-0.5 text-[10px] bg-background font-mono">
                    ⌘K
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="mt-2 flex-1 space-y-1 pb-6">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  
                  // التحقق مما إذا كان المسار الحالي ينتمي للأب أو لأحد أبنائه لفتح القائمة تلقائياً
                  const isChildActive = item.children?.some(child => pathname === child.href);
                  const isOpen = isActive || isChildActive;

                  return (
                    <div key={item.href} className="space-y-1">
                      <Link
                        href={item.href}
                        className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all duration-200 ${
                          isActive
                            ? "bg-primary/15 text-primary border border-primary/20 shadow-sm"
                            : "text-muted-foreground hover:bg-card hover:text-heading"
                        }`}
                      >
                        <Icon className={`text-base transition-colors ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-heading"}`} />
                        <span className="flex-1">{item.name}</span>
                        {item.children && (
                          <LuChevronDown className={`text-xs text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180 text-primary" : ""}`} />
                        )}
                      </Link>

                      {/* Children Submenu - تفتح فقط عند فتح الصفحة الرئيسية للأب أو أحد أبنائه */}
                      {item.children && isOpen && (
                        <div className="mr-4 pr-3 border-r border-border/60 space-y-1 my-1">
                          {item.children.map((child) => {
                            const isChildCurrent = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-medium transition-all duration-200 ${
                                  isChildCurrent
                                    ? "text-primary bg-primary/10 font-bold"
                                    : "text-muted-foreground/70 hover:text-heading hover:bg-card/50"
                                }`}
                              >
                                <LuChevronLeft className="h-3 w-3 opacity-50" />
                                <span className="flex-1">{child.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Toggle Header */}
        <div className="mx-4 mb-6 flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 backdrop-blur-md lg:hidden">
          <div className="flex items-center gap-2">
            <LuBookOpen className="h-5 w-5 text-primary" />
            <span className="font-bold text-heading text-sm">تصفح التوثيق</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-2 rounded-xl bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary border border-primary/20 transition-all hover:bg-primary/20"
          >
            {mobileMenuOpen ? <LuX className="h-4 w-4" /> : <LuMenu className="h-4 w-4" />}
            <span>{mobileMenuOpen ? "إغلاق القائمة" : "المرجع المساعد"}</span>
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="mx-4 mb-6 p-4 rounded-2xl bg-card border border-border lg:hidden space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              const isChildActive = item.children?.some(child => pathname === child.href);
              const isOpen = isActive || isChildActive;

              return (
                <div key={item.href} className="space-y-1">
                  <Link
                    href={item.href}
                    onClick={() => !item.children && setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-bold transition-all ${
                      isActive ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-background hover:text-heading"
                    }`}
                  >
                    <Icon className="text-sm" />
                    <span className="flex-1">{item.name}</span>
                  </Link>

                  {/* Mobile Submenu */}
                  {item.children && isOpen && (
                    <div className="mr-4 pr-3 border-r border-border/60 space-y-1 my-1">
                      {item.children.map((child) => {
                        const isChildCurrent = pathname === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-medium transition-all ${
                              isChildCurrent
                                ? "text-primary bg-primary/10 font-bold"
                                : "text-muted-foreground/70 hover:text-heading"
                            }`}
                          >
                            <span className="flex-1">{child.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Main Content Viewport */}
        <main className="min-w-0 flex-1">
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}