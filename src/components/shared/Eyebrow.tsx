import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface EyebrowProps {
  children: ReactNode;
  tone?: "primary" | "teal";
  className?: string;
}

export function Eyebrow({ children, tone = "primary", className }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold shadow-card",
        tone === "primary" ? "border-primary-soft bg-card text-primary" : "border-teal-soft bg-card text-teal",
        className,
      )}
    >
      <span className="relative flex size-2">
        <span className={cn("absolute inline-flex size-full rounded-full animate-ping-soft", tone === "primary" ? "bg-primary" : "bg-teal")} />
        <span className={cn("relative inline-flex size-2 rounded-full", tone === "primary" ? "bg-primary" : "bg-teal")} />
      </span>
      {children}
    </span>
  );
}
