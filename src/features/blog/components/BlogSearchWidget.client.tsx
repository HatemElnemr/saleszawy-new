"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { LuArrowLeft, LuSearch } from "react-icons/lu";
import { Input } from "@/components/ui/input";

interface BlogSearchWidgetProps {
  currentQuery?: string;
}

export function BlogSearchWidget({ currentQuery = "" }: BlogSearchWidgetProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (searchTimer.current) clearTimeout(searchTimer.current);
    },
    [],
  );

  function handleSearch(query: string) {
    if (searchTimer.current) clearTimeout(searchTimer.current);

    searchTimer.current = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (!query.trim()) params.delete("q");
      else params.set("q", query.trim());

      startTransition(() => {
        const queryString = params.toString();
        router.replace(`${pathname}${queryString ? `?${queryString}` : ""}`);
      });
    }, 300);
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-heading">
        <LuSearch className="text-primary" />
        بحث في المدونة
      </h3>
      <div className="relative">
        <Input
          type="search"
          defaultValue={currentQuery}
          onChange={(event) => handleSearch(event.target.value)}
          placeholder="اكتب كلمة البحث..."
          className="h-11 w-full rounded-xl border-border bg-background px-3.5 py-2.5 pr-9 text-xs text-heading placeholder-muted-foreground"
        />
        <button
          type="button"
          aria-label="بحث"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-heading"
        >
          <LuArrowLeft className="text-xs rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
