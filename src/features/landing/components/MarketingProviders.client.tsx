"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { PageTransition } from "@/components/motion/PageTransition.client";
import { QueryProvider } from "@/components/providers/QueryProvider.client";

export function MarketingProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <QueryProvider>
        <PageTransition>{children}</PageTransition>
      </QueryProvider>
    </MotionConfig>
  );
}
