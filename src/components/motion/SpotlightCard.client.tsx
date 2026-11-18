"use client";

import type { ReactNode, MouseEvent } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/** Card with a mouse-following gradient border + glow. */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      onMouseMove={onMove}
      className={cn(
        "spotlight rounded-3xl border bg-card shadow-card transition-transform duration-500 hover:-translate-y-1",
        className,
      )}
    >
      {children}
    </div>
  );
}
