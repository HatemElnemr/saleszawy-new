"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LuBookOpen, LuMenu, LuX } from "react-icons/lu";
import { DocsNavigation } from "@/features/docs/components/DocsNavigation.client";
import { useDocsSidebar } from "@/features/docs/hooks/useDocsSidebar";

export default function DocsSidebar() {
  const sidebar = useDocsSidebar();

  return (
    <>
      <aside className="sticky top-25 z-30 hidden h-[calc(100vh-100px)] w-70 shrink-0 overflow-hidden border-l border-border bg-background/50 backdrop-blur-xl lg:block">
        <div className="h-full overflow-y-auto px-3 pb-10">
          <div className="py-4">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-xs text-muted-foreground shadow-sm">
              <LuBookOpen className="shrink-0 text-sm text-primary" />
              <span className="flex-1">أقسام التوثيق</span>
            </div>
          </div>
          <DocsNavigation
            {...sidebar.tree}
            pathname={sidebar.pathname}
            search={sidebar.search}
          />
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
            aria-expanded={sidebar.mobileMenuOpen}
            aria-controls="docs-mobile-sidebar"
            onClick={sidebar.toggleMobileMenu}
            className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary/20"
          >
            {sidebar.mobileMenuOpen ? (
              <LuX className="h-4 w-4" />
            ) : (
              <LuMenu className="h-4 w-4" />
            )}
            <span>
              {sidebar.mobileMenuOpen ? "إغلاق القائمة" : "المرجع المساعد"}
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {sidebar.mobileMenuOpen && (
            <motion.div
              id="docs-mobile-sidebar"
              initial={sidebar.mobileMenuAnimation.initial}
              animate={sidebar.mobileMenuAnimation.open}
              exit={sidebar.mobileMenuAnimation.closed}
              transition={sidebar.mobileMenuAnimation.transition}
              className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-float"
            >
              <div className="max-h-[calc(100dvh-12rem)] overflow-y-auto p-4">
                <DocsNavigation
                  {...sidebar.tree}
                  pathname={sidebar.pathname}
                  search={sidebar.search}
                  onNavigate={sidebar.closeMobileMenu}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
