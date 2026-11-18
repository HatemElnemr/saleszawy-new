"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { LuLayers, LuSearch, LuArrowLeft } from "react-icons/lu";
import { Input } from "@/components/ui/input";
import type { BlogCategory } from "../types";

export interface BlogFiltersProps {
  categories: BlogCategory[];
  currentCategory?: string;
}

export function BlogFilters({
  categories,
  currentCategory = "all",
}: BlogFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const updateFilters = (newCategory?: string, newQuery?: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (newCategory !== undefined) {
      if (newCategory === "all") {
        params.delete("category");
      } else {
        params.set("category", newCategory);
      }
    }

    if (newQuery !== undefined) {
      if (!newQuery.trim()) {
        params.delete("q");
      } else {
        params.set("q", newQuery.trim());
      }
    }

    startTransition(() => {
      const queryString = params.toString();
      router.push(`${pathname}${queryString ? `?${queryString}` : ""}`);
    });
  };

  return (
    <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((cat) => {
        const isActive = (cat.slug === "all" && (!currentCategory || currentCategory === "all")) || currentCategory === cat.slug;
        return (
          <button
            key={cat.slug}
            type="button"
            onClick={() => updateFilters(cat.slug, undefined)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              isActive
                ? "bg-primary text-primary-foreground shadow-glow-primary"
                : "bg-card border border-border text-muted-foreground hover:text-heading hover:bg-muted"
            }`}
          >
            <LuLayers className="size-3.5" />
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export function BlogSearchWidget({ currentQuery = "" }: { currentQuery?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const handleSearch = (q: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!q.trim()) {
      params.delete("q");
    } else {
      params.set("q", q.trim());
    }
    startTransition(() => {
      const queryString = params.toString();
      router.push(`${pathname}${queryString ? `?${queryString}` : ""}`);
    });
  };

  return (
    <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
      <h3 className="text-sm font-bold text-heading mb-3 flex items-center gap-2">
        <LuSearch className="text-primary" />
        بحث في المدونة
      </h3>
      <div className="relative">
        <Input
          type="search"
          defaultValue={currentQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="اكتب كلمة البحث..."
          className="w-full bg-background border-border rounded-xl px-3.5 py-2.5 text-xs text-heading placeholder-muted-foreground pr-9 h-11"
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
