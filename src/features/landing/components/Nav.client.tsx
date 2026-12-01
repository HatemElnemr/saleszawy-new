"use client";

import { motion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { LuMenu } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/Logo";
import { NAV_LINKS } from "@/config/site";
import {
  resolveHeaderActions,
  useLayoutConfig,
} from "@/features/landing/hooks/useLayoutConfig";
import { HeaderActions } from "@/features/landing/components/HeaderActions.client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { normalizeNavItems } from "../utils/nav";
import type { AuthUser } from "@/types/auth";

export interface NavProps {
  user?: AuthUser | null;
}

export function Nav({ user }: NavProps) {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);
  });

  const pathname = usePathname();
  const {
    data: layout,
    isLoading: layoutLoading,
    isPlaceholderData: layoutIsPlaceholder,
    isFetching: layoutFetching,
  } = useLayoutConfig();
  const isLayoutPending =
    layoutLoading || (layoutIsPlaceholder && layoutFetching);

  const navLinks = normalizeNavItems(layout?.header.links, NAV_LINKS);
  const headerActions = resolveHeaderActions(layout?.header.actions);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-right bg-gradient-brand"
      />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "mx-auto flex w-full max-w-7xl items-center justify-between gap-3 rounded-full px-3 py-2 transition-[background-color,box-shadow,border-color,padding] duration-300 sm:px-5",
            scrolled
              ? "border border-border/50 bg-background/80 shadow-float backdrop-blur-md"
              : "border border-transparent bg-transparent"
          )}
        >
          <div className="shrink-0">
            <Logo />
          </div>

          <ul className="hidden items-center gap-1 xl:flex">
            {isLayoutPending
              ? [0, 1, 2, 3, 4].map((index) => (
                  <li key={index} aria-hidden="true">
                    <span className="block h-8 w-20 animate-pulse rounded-full bg-muted/80" />
                  </li>
                ))
              : navLinks.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      target={item.newTab ? "_blank" : undefined}
                      rel={item.newTab ? "noopener noreferrer" : undefined}
                      className={cn(
                        "relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-primary-tint hover:text-primary",
                        pathname === item.href
                          ? "bg-primary/15 text-primary"
                          : "text-muted-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            {isLayoutPending ? (
              <div className="hidden items-center gap-2 md:flex" aria-hidden="true">
                <span className="h-9 w-24 animate-pulse rounded-full bg-muted/80" />
                <span className="h-9 w-24 animate-pulse rounded-full bg-muted/60" />
              </div>
            ) : (
              <HeaderActions actions={headerActions} user={user} />
            )}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="glass"
                  size="icon"
                  className="size-11 xl:hidden"
                  aria-label="القائمة"
                >
                  <LuMenu />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[85vw] max-w-sm border-s bg-background p-6"
                dir="rtl"
              >
                <SheetTitle className="sr-only">القائمة</SheetTitle>
                <Logo />
                <ul className="mt-10 flex flex-col gap-1">
                  {navLinks.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        target={item.newTab ? "_blank" : undefined}
                        rel={item.newTab ? "noopener noreferrer" : undefined}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl px-4 py-3 text-lg font-bold text-heading transition-colors hover:bg-primary-tint hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <HeaderActions
                  actions={headerActions}
                  user={user}
                  stacked
                  onNavigate={() => setOpen(false)}
                  className="mt-6 border-t border-border pt-5"
                />
              </SheetContent>
            </Sheet>
          </div>
        </motion.nav>
      </header>
    </>
  );
}