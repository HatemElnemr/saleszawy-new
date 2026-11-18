"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { LuArrowLeft, LuSearch } from "react-icons/lu";
import { Input } from "@/components/ui/input";

interface BlogSearchWidgetProps {
  currentQuery?: string;
}

export function BlogSearchWidget({ currentQuery = "" }: BlogSearchWidgetProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  function handleSearch(query: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!query.trim()) {
      params.delete("q");
    } else {
      params.set("q", query.trim());
    }
    startTransition(() => {
      const queryString = params.toString();
      router.push(`${pathname}${queryString ? `?${queryString}` : ""}`);
    });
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
