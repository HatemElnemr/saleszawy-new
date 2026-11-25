"use client";

import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { useState } from "react";
import { LuLogIn, LuMenu, LuRocket } from "react-icons/lu";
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
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutConfig } from "../hooks/useLayoutConfig";
import { normalizeNavItems } from "../utils/nav";

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);
  });

  const pathname = usePathname();

  const { data: layout } = useLayoutConfig();
  const navLinks = normalizeNavItems(layout?.header.links, NAV_LINKS);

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
              ? "bg-background/80 backdrop-blur-md border border-border/50 shadow-float"
              : "border border-transparent bg-transparent",
          )}
        >
          <div className="shrink-0">
            <Logo />
          </div>

          <ul className="hidden items-center gap-1 xl:flex">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className={`relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-primary-tint hover:text-primary ${pathname === l.href ? "bg-primary/15 text-primary" : "text-muted-foreground"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              asChild
              variant="glass"
              size="pill"
              className="hidden sm:inline-flex"
            >
              <Link href="/login">
                <LuLogIn /> تسجيل الدخول
              </Link>
            </Button>
            <Button
              asChild
              variant="hero"
              size="pill"
              className="max-[380px]:w-11 max-[380px]:px-0"
            >
              <Link href="/register">
                <LuRocket />
                <span className="max-[380px]:sr-only">ابدأ مجاناً</span>
              </Link>
            </Button>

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
                  {NAV_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl px-4 py-3 text-lg font-bold text-heading transition-colors hover:bg-primary-tint hover:text-primary"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3">
                  <Button asChild variant="hero" size="xl">
                    <Link href="/register">
                      🚀 إنشاء شركة جديدة (تجربة مجانية)
                    </Link>
                  </Button>
                  <Button asChild variant="glass" size="xl">
                    <Link href="/login">تسجيل الدخول</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </motion.nav>
      </header>
    </>
  );
}
