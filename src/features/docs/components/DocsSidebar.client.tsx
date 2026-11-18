"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LuBookOpen,
  LuChevronDown,
  LuChevronLeft,
  LuMenu,
  LuSparkles,
  LuX,
} from "react-icons/lu";
import { navItems } from "@/features/docs/data/nav";

export default function DocsSidebar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuTransition = {
    duration: shouldReduceMotion ? 0.16 : 0.22,
    ease: "easeOut" as const,
  };
  const submenuInitial = shouldReduceMotion
    ? { opacity: 0 }
    : { height: 0, opacity: 0 };
  const submenuOpen = shouldReduceMotion
    ? { opacity: 1 }
    : { height: "auto", opacity: 1 };
  const submenuClosed = shouldReduceMotion
    ? { opacity: 0 }
    : { height: 0, opacity: 0 };
  const mobileMenuInitial = shouldReduceMotion
    ? { opacity: 0 }
    : { height: 0, opacity: 0, y: -8 };
  const mobileMenuOpenState = shouldReduceMotion
    ? { opacity: 1 }
    : { height: "auto", opacity: 1, y: 0 };
  const mobileMenuClosedState = shouldReduceMotion
    ? { opacity: 0 }
    : { height: 0, opacity: 0, y: -8 };

  return (
    <>
      <aside className="sticky top-25 z-30 hidden h-[calc(100vh-100px)] w-70 shrink-0 overflow-hidden border-l border-border bg-background/50 backdrop-blur-xl lg:block">
        <div className="h-full overflow-y-auto px-3 pb-10">
          <div className="py-4">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-xs text-muted-foreground shadow-sm">
              <LuSparkles className="shrink-0 text-sm text-primary" />
              <span className="flex-1">ابحث في التوثيق...</span>
              <span className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                ⌘K
              </span>
            </div>
          </div>
          <nav className="mt-2 space-y-1 pb-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              const isOpen =
                isActive || item.children?.some((child) => pathname === child.href);

              return (
                <div key={item.href} className="space-y-1">
                  <Link
                    href={item.href}
                    className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all duration-200 ${
                      isActive
                        ? "border border-primary/20 bg-primary/15 text-primary shadow-sm"
                        : "text-muted-foreground hover:bg-card hover:text-heading"
                    }`}
                  >
                    <Icon
                      className={`text-base transition-colors ${
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground group-hover:text-heading"
                      }`}
                    />
                    <span className="flex-1">{item.name}</span>
                    {item.children && (
                      <LuChevronDown
                        className={`text-xs text-muted-foreground transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    )}
                  </Link>
                  <AnimatePresence initial={false}>
                    {item.children && isOpen && (
                      <motion.div
                        initial={submenuInitial}
                        animate={submenuOpen}
                        exit={submenuClosed}
                        transition={menuTransition}
                        className="my-1 mr-4 overflow-hidden border-r border-border/60 pr-3"
                      >
                        <div className="space-y-1">
                          {item.children.map((child) => {
                            const isChildCurrent = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-medium transition-all duration-200 ${
                                  isChildCurrent
                                    ? "bg-primary/10 font-bold text-primary"
                                    : "text-muted-foreground/70 hover:bg-card/50 hover:text-heading"
                                }`}
                              >
                                <LuChevronLeft className="h-3 w-3 opacity-50" />
                                <span className="flex-1">{child.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>
        </div>
      </aside>

      <div className="relative z-40 mx-4 mb-6 lg:hidden">
        <div className="flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <LuBookOpen className="h-5 w-5 text-primary" />
            <span className="text-sm font-bold text-heading">تصفح التوثيق</span>
          </div>
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="docs-mobile-sidebar"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary transition-all hover:bg-primary/20"
          >
            {mobileMenuOpen ? <LuX className="h-4 w-4" /> : <LuMenu className="h-4 w-4" />}
            <span>{mobileMenuOpen ? "إغلاق القائمة" : "المرجع المساعد"}</span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.nav
              id="docs-mobile-sidebar"
              initial={mobileMenuInitial}
              animate={mobileMenuOpenState}
              exit={mobileMenuClosedState}
              transition={menuTransition}
              className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-float"
            >
              <div className="max-h-[calc(100dvh-12rem)] overflow-y-auto p-4">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  const isOpen =
                    isActive || item.children?.some((child) => pathname === child.href);

                  return (
                    <div key={item.href} className="space-y-1">
                      <Link
                        href={item.href}
                        onClick={() => !item.children && setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-bold transition-all ${
                          isActive
                            ? "bg-primary/15 text-primary"
                            : "text-muted-foreground hover:bg-background hover:text-heading"
                        }`}
                      >
                        <Icon className="text-sm" />
                        <span className="flex-1">{item.name}</span>
                      </Link>
                      <AnimatePresence initial={false}>
                        {item.children && isOpen && (
                          <motion.div
                            initial={submenuInitial}
                            animate={submenuOpen}
                            exit={submenuClosed}
                            transition={menuTransition}
                            className="my-1 mr-4 overflow-hidden border-r border-border/60 pr-3"
                          >
                            <div className="space-y-1">
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-medium transition-all ${
                                    pathname === child.href
                                      ? "bg-primary/10 font-bold text-primary"
                                      : "text-muted-foreground/70 hover:text-heading"
                                  }`}
                                >
                                  <span className="flex-1">{child.name}</span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
