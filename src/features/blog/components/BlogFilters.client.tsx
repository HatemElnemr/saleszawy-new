"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { LuLayers } from "react-icons/lu";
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

  function updateCategory(category: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("filter[category]");
    } else {
      params.set("filter[category]", category);
    }

    startTransition(() => {
      const queryString = params.toString();
      router.push(`${pathname}${queryString ? `?${queryString}` : ""}`);
    });
  }

  return (
    <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((category) => {
        const isActive =
          (category.slug === "all" &&
            (!currentCategory || currentCategory === "all")) ||
          currentCategory === category.slug;
        return (
          <button
            key={category.slug}
            type="button"
            onClick={() => updateCategory(category.slug)}
            className={`flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              isActive
                ? "bg-primary text-primary-foreground shadow-glow-primary"
                : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-heading"
            }`}
          >
            <LuLayers className="size-3.5" />
            <span>{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}
