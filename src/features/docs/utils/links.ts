export function getDocsArticleHref(sectionSlug: string, articleSlug: string) {
  return `/docs/${encodeURIComponent(sectionSlug)}/${encodeURIComponent(articleSlug)}`;
}
