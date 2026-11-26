"use client";

import Link from "next/link";
import { LuLoaderCircle, LuSearch } from "react-icons/lu";
import type { DocsSearchResult } from "@/types/docs";
import { getDocsArticleHref } from "@/features/docs/utils/links";

export interface DocsSearchProps {
  value: string;
  query: string;
  results: DocsSearchResult[] | undefined;
  isLoading: boolean;
  isError: boolean;
  isDebouncing: boolean;
  onChange: (value: string) => void;
  onRetry: () => void;
  onNavigate?: () => void;
}

export function DocsSearch({
  value,
  query,
  results,
  isLoading,
  isError,
  isDebouncing,
  onChange,
  onRetry,
  onNavigate,
}: DocsSearchProps) {
  const trimmedValue = value.trim();
  const waiting = isDebouncing || isLoading;

  return (
    <div className="relative mb-3">
      <label className="relative block">
        <LuSearch className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="ابحث في التوثيق..."
          aria-label="ابحث في التوثيق"
          className="h-10 w-full rounded-xl border border-border bg-card pe-9 ps-3 text-xs text-heading outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/10"
        />
      </label>

      {trimmedValue && (
        <div
          aria-live="polite"
          className="mt-2 max-h-64 overflow-y-auto rounded-xl border border-border bg-card shadow-card"
        >
          {trimmedValue.length < 2 ? (
            <p className="p-3 text-xs text-muted-foreground">
              اكتب حرفين على الأقل للبحث.
            </p>
          ) : waiting ? (
            <p className="flex items-center gap-2 p-3 text-xs text-muted-foreground">
              <LuLoaderCircle className="size-4 animate-spin" />
              جارٍ البحث...
            </p>
          ) : isError && query === trimmedValue ? (
            <div className="p-3 text-xs text-muted-foreground">
              <p>تعذر البحث في التوثيق.</p>
              <button
                type="button"
                onClick={onRetry}
                className="mt-2 font-bold text-primary hover:underline"
              >
                إعادة المحاولة
              </button>
            </div>
          ) : results?.length ? (
            <ul className="divide-y divide-border">
              {results.map((result) => (
                <li key={`${result.section.slug}-${result.slug}`}>
                  <Link
                    href={getDocsArticleHref(
                      result.section.slug,
                      result.slug,
                    )}
                    onClick={onNavigate}
                    className="block p-3 transition-colors hover:bg-muted/60"
                  >
                    <span className="block text-xs font-bold text-heading">
                      {result.title}
                    </span>
                    <span className="mt-1 block text-[11px] text-muted-foreground">
                      {result.section.title}
                    </span>
                    {result.snippet && (
                      <span className="mt-1 block text-[11px] leading-5 text-muted-foreground">
                        {result.snippet}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-3 text-xs text-muted-foreground">
              لا توجد نتائج مطابقة.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
