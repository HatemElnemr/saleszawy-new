"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LayoutNavItem } from "@/types/layout";

export interface HeaderActionsProps {
  /** Comes from `header.actions` in the layout API response. */
  actions?: LayoutNavItem[];
  stacked?: boolean;
  className?: string;
  onNavigate?: () => void;
}

export function HeaderActions({
  actions = [],
  stacked = false,
  className,
  onNavigate,
}: HeaderActionsProps) {
  const visibleActions = actions.filter(
    (action): action is LayoutNavItem & { url: string } => Boolean(action.url),
  );

  if (visibleActions.length === 0) return null;

  return (
    <div
      className={cn(
        stacked ? "flex flex-col gap-2" : "flex items-center gap-2",
        className,
      )}
    >
      {visibleActions.map((action) => (
        <Button
          key={action.id}
          asChild
          variant={action.variant === "primary" ? "brand" : "glass"}
          size="pill"
          className={cn(
            "shrink-0 whitespace-nowrap text-[11px] font-bold sm:text-xs",
            stacked ? "h-11 w-full justify-center" : "h-9 px-3 sm:h-10 sm:px-5",
          )}
        >
          <Link
            href={action.url}
            target={action.new_tab ? "_blank" : undefined}
            rel={action.new_tab ? "noopener noreferrer" : undefined}
            onClick={onNavigate}
          >
            {action.label}
          </Link>
        </Button>
      ))}
    </div>
  );
}
