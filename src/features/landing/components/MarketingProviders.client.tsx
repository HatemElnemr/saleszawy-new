"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { QueryProvider } from "@/components/providers/QueryProvider.client";

export function MarketingProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <QueryProvider>
        {children}
      </QueryProvider>
    </MotionConfig>
  );
}
