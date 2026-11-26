"use client";

import Link from "next/link";
import {
  LuBookOpen,
  LuChevronLeft,
  LuMessageSquare,
  LuRocket,
  LuZap,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import type { DocsTreeSection } from "@/types/docs";
import { getDocsArticleHref } from "@/features/docs/utils/links";

const sectionIcons: Record<string, IconType> = {
  rocket: LuRocket,
  "chat-bubble-left-right": LuMessageSquare,
  zap: LuZap,
};

function sectionHasCurrentArticle(
  section: DocsTreeSection,
  pathname: string,
): boolean {
  return (
    (section.articles ?? []).some(
      (article) =>
        pathname === getDocsArticleHref(section.slug, article.slug),
    ) ||
    (section.children ?? []).some((child) =>
      sectionHasCurrentArticle(child, pathname),
    )
  );
}

function SectionLinks({
  sections,
  pathname,
  onNavigate,
}: {
  sections: DocsTreeSection[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="space-y-1">
      {sections.map((section) => {
        const Icon = section.icon
          ? sectionIcons[section.icon] ?? LuBookOpen
          : LuBookOpen;
        const isActive = sectionHasCurrentArticle(section, pathname);

        return (
          <div key={section.slug} className="space-y-1">
            <div
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="shrink-0 text-base" />
              <span>{section.title}</span>
            </div>

            <div className="mr-4 space-y-1 border-r border-border/60 pr-3">
              {(section.articles ?? []).map((article) => {
                const href = getDocsArticleHref(section.slug, article.slug);
                const isCurrent = pathname === href;

                return (
                  <Link
                    key={article.slug}
                    href={href}
                    onClick={onNavigate}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-medium transition-colors ${
                      isCurrent
                        ? "bg-primary/10 font-bold text-primary"
                        : "text-muted-foreground/70 hover:bg-card/50 hover:text-heading"
                    }`}
                  >
                    <LuChevronLeft className="h-3 w-3 shrink-0 opacity-50" />
                    <span>{article.title}</span>
                  </Link>
                );
              })}

              {section.children?.length ? (
                <SectionLinks
                  sections={section.children}
                  pathname={pathname}
                  onNavigate={onNavigate}
                />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function DocsTreeNavigation({
  sections,
  pathname,
  onNavigate,
}: {
  sections: DocsTreeSection[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <SectionLinks
      sections={sections}
      pathname={pathname}
      onNavigate={onNavigate}
    />
  );
}
