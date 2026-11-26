"use client";

import Link from "next/link";
import { LuHouse } from "react-icons/lu";
import { DocsSearch } from "@/features/docs/components/DocsSearch.client";
import type { DocsSearchProps } from "@/features/docs/components/DocsSearch.client";
import { DocsTreeNavigation } from "@/features/docs/components/DocsTreeNavigation.client";
import type { DocsTreeSection } from "@/types/docs";

interface DocsNavigationProps {
  sections: DocsTreeSection[] | undefined;
  pathname: string;
  isLoading: boolean;
  error: boolean;
  onRetry: () => void;
  search: DocsSearchProps;
  onNavigate?: () => void;
}

export function DocsNavigation({
  sections,
  pathname,
  isLoading,
  error,
  onRetry,
  search,
  onNavigate,
}: DocsNavigationProps) {
  return (
    <nav className="space-y-1 pb-6">
      <DocsSearch {...search} onNavigate={onNavigate} />

      <Link
        href="/docs"
        onClick={onNavigate}
        aria-current={pathname === "/docs" ? "page" : undefined}
        className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors ${
          pathname === "/docs"
            ? "border border-primary/20 bg-primary/15 text-primary shadow-sm"
            : "text-muted-foreground hover:bg-card hover:text-heading"
        }`}
      >
        <LuHouse className="text-base" />
        <span>البداية</span>
      </Link>

      {isLoading ? (
        <div
          aria-label="جارٍ تحميل أقسام التوثيق"
          className="space-y-2 px-3.5 py-3"
        >
          <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
        </div>
      ) : error ? (
        <div
          role="alert"
          className="m-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-xs text-muted-foreground"
        >
          <p>تعذر تحميل أقسام التوثيق.</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 font-bold text-primary hover:underline"
          >
            إعادة المحاولة
          </button>
        </div>
      ) : sections?.length ? (
        <DocsTreeNavigation
          sections={sections}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      ) : (
        <p className="px-3.5 py-3 text-xs text-muted-foreground">
          لا توجد صفحات توثيق متاحة حالياً.
        </p>
      )}
    </nav>
  );
}
