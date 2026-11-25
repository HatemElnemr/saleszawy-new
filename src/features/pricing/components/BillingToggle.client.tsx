"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface BillingToggleProps {
  annual: boolean;
  onToggle: (annual: boolean) => void;
  layoutId?: string;
  monthlyLabel?: string;
  yearlyLabel?: string;
  yearlyBadge?: string;
}

export function BillingToggle({
  annual,
  onToggle,
  layoutId = "bill-pill",
  monthlyLabel = "اشتراك شهري",
  yearlyLabel = "اشتراك سنوي",
  yearlyBadge = "وفر 20%",
}: BillingToggleProps) {
  return (
    <div className="relative flex rounded-full border bg-card p-1.5 shadow-card">
      {[
        { v: false, l: monthlyLabel },
        { v: true, l: yearlyLabel },
      ].map((o) => (
        <button
          key={o.l}
          type="button"
          onClick={() => onToggle(o.v)}
          className={cn(
            "relative flex items-center cursor-pointer gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold transition-colors",
            annual === o.v ? "text-primary-foreground" : "text-muted-foreground",
          )}
        >
          {annual === o.v && (
            <motion.span
              layoutId={layoutId}
              className="absolute inset-0 rounded-full bg-primary shadow-glow-primary"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative">{o.l}</span>
          {o.v && yearlyBadge && (
            <span
              className={cn(
                "relative rounded-full px-2 py-0.5 text-[10px]",
                annual ? "bg-card text-primary" : "bg-teal-soft text-teal",
              )}
            >
              {yearlyBadge}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
