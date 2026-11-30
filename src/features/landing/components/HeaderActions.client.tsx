"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LayoutNavItem } from "@/types/layout";
import type { AuthUser } from "@/types/auth";
import {
  getAvatarInitial,
  getAvatarUrl,
  getDisplayName,
} from "@/features/auth/utils/avatar";

export interface HeaderActionsProps {
  /** Comes from `header.actions` in the layout API response. */
  actions?: LayoutNavItem[];
  /** When present, the avatar replaces the login/register actions. */
  user?: AuthUser | null;
  stacked?: boolean;
  className?: string;
  onNavigate?: () => void;
}

export function HeaderActions({
  actions = [],
  user,
  stacked = false,
  className,
  onNavigate,
}: HeaderActionsProps) {
  if (user) {
    const avatarUrl = getAvatarUrl(user);
    const displayName = getDisplayName(user);

    return (
      <Link
        href="/profile"
        onClick={onNavigate}
        aria-label={`الملف الشخصي: ${displayName}`}
        title={displayName}
        className={cn(
          "inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-primary-soft text-sm font-black text-primary shadow-glow-primary transition-transform hover:scale-105",
          stacked && "size-11",
          className,
        )}
      >
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={displayName}
            width={44}
            height={44}
            unoptimized
            className="size-full object-cover"
          />
        ) : (
          getAvatarInitial(user)
        )}
      </Link>
    );
  }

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
