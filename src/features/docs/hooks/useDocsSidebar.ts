"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { useDocsSearch } from "@/features/docs/hooks/useDocsSearch";
import { useDocsTree } from "@/features/docs/hooks/useDocsTree";

export function useDocsSidebar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const treeQuery = useDocsTree();
  const searchQueryResult = useDocsSearch(searchQuery);
  const trimmedSearchValue = searchValue.trim();

  useEffect(() => {
    const timeout = setTimeout(() => setSearchQuery(trimmedSearchValue), 300);
    return () => clearTimeout(timeout);
  }, [trimmedSearchValue]);

  const menuTransition = {
    duration: shouldReduceMotion ? 0.16 : 0.22,
    ease: "easeOut" as const,
  };

  return {
    pathname,
    mobileMenuOpen,
    toggleMobileMenu: () => setMobileMenuOpen((open) => !open),
    closeMobileMenu: () => setMobileMenuOpen(false),
    tree: {
      sections: treeQuery.data,
      isLoading: treeQuery.isLoading,
      error: treeQuery.isError && !treeQuery.data,
      onRetry: () => void treeQuery.refetch(),
    },
    search: {
      value: searchValue,
      query: searchQuery,
      results: searchQueryResult.data,
      isLoading: searchQueryResult.isLoading,
      isError: searchQueryResult.isError,
      isDebouncing:
        trimmedSearchValue.length >= 2 &&
        trimmedSearchValue !== searchQuery,
      onChange: setSearchValue,
      onRetry: () => void searchQueryResult.refetch(),
    },
    mobileMenuAnimation: {
      transition: menuTransition,
      initial: shouldReduceMotion
        ? { opacity: 0 }
        : { height: 0, opacity: 0, y: -8 },
      open: shouldReduceMotion
        ? { opacity: 1 }
        : { height: "auto", opacity: 1, y: 0 },
      closed: shouldReduceMotion
        ? { opacity: 0 }
        : { height: 0, opacity: 0, y: -8 },
    },
  };
}
