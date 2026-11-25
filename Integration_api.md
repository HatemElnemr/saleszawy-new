# Home Page Blocks API Integration Guide (Saleszawy)

This document specifies how to integrate all `home` page blocks fetched from `/pages/home/blocks/{key}` into the Next.js + TypeScript frontend and clean up hardcoded/mock section copy and arrays across the landing components.

---

## 1. Backend Response Envelope

Every block endpoint returns this exact envelope:

```json
{
  "success": true,
  "message": "",
  "data": {
    "id": 17,
    "key": "hero",
    "type": "hero",
    "data": {
      "...": "block-specific payload"
    }
  },
  "meta": {}
}
```

> **Important Unwrapping Rule:**
> - `axios.client.ts` (`unwrapData`) unwraps the outer `data` field, yielding `{ id, key, type, data: { ... } }`.
> - The actual block fields live inside `record.data` (i.e., `data.data` in the raw JSON).
> - Always extract `record.data` in `src/lib/api/pages.ts` so `usePageBlock<TPayload>("home", key)` returns `TPayload` directly.

---

## 2. Exact Block Keys & Payload Schemas

All 15 blocks on the `home` page map 1-to-1 to these exact `key` values:

| # | `key` (`type`) | Exact Payload Fields in `data.data` |
|---|---|---|
| 1 | `hero` | `badge_label`, `badge_text`, `title`, `description`, `primary_cta { label, url }`, `secondary_cta { label, url }`, `note`, `stats[] { value, label }` |
| 2 | `partners` | `eyebrow`, `title`, `subtitle` |
| 3 | `problem_solution` | `eyebrow`, `title`, `subtitle`, `before_label`, `after_label`, `after_title`, `points[]` |
| 4 | `showcase` | `eyebrow`, `title`, `subtitle`, `items[] { title, description, points[] }`, `footer_text`, `footer_cta { label, url }` |
| 5 | `features_explorer` | `eyebrow`, `title`, `subtitle`, `cta { label, url }` |
| 6 | `pbx` | `eyebrow`, `title`, `description`, `points[]` |
| 7 | `steps` | `eyebrow`, `title`, `steps[] { title, description }` |
| 8 | `stats` | `items[] { value, label }` |
| 9 | `comparison` | `eyebrow`, `title`, `feature_label`, `us_label`, `them_label`, `rows[] { feature, us, them }` |
| 10 | `pricing` | `eyebrow`, `title`, `subtitle`, `monthly_label`, `yearly_label`, `yearly_badge` |
| 11 | `integrations` | `eyebrow`, `title` |
| 12 | `faq` | `eyebrow`, `title`, `group` |
| 13 | `blog` | `eyebrow`, `title`, `limit` |
| 14 | `about` | `eyebrow`, `title`, `description`, `highlights[] { title, text }` |
| 15 | `contact` | `eyebrow`, `title`, `whatsapp_label`, `whatsapp_number`, `whatsapp_url`, `privacy_note`, `form_title`, `submit_label` |
| 16 | `cta` | `title`, `subtitle`, `primary_cta { label, url }`, `secondary_cta { label, url }` |

---

## 3. Types (`src/types/page-block.ts`)

Create or update `src/types/page-block.ts` with interfaces matching every block above:

```ts
export interface BlockCta {
  label: string;
  url: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface HeroBlockData {
  badge_label: string;
  badge_text: string;
  title: string;
  description: string;
  primary_cta: BlockCta;
  secondary_cta: BlockCta;
  note: string;
  stats: StatItem[];
}

export interface PartnersBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface ProblemSolutionBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  before_label: string;
  after_label: string;
  after_title: string;
  points: string[];
}

export interface ShowcaseItem {
  title: string;
  description: string;
  points: string[];
}

export interface ShowcaseBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ShowcaseItem[];
  footer_text: string;
  footer_cta: BlockCta;
}

export interface FeaturesExplorerBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: BlockCta;
}

export interface PbxBlockData {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
}

export interface StepItem {
  title: string;
  description: string;
}

export interface StepsBlockData {
  eyebrow: string;
  title: string;
  steps: StepItem[];
}

export interface StatsBlockData {
  items: StatItem[];
}

export interface ComparisonRow {
  feature: string;
  us: string;
  them: string;
}

export interface ComparisonBlockData {
  eyebrow: string;
  title: string;
  feature_label: string;
  us_label: string;
  them_label: string;
  rows: ComparisonRow[];
}

export interface PricingBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  monthly_label: string;
  yearly_label: string;
  yearly_badge: string;
}

export interface IntegrationsBlockData {
  eyebrow: string;
  title: string;
}

export interface FaqBlockData {
  eyebrow: string;
  title: string;
  group?: string;
}

export interface BlogBlockData {
  eyebrow: string;
  title: string;
  limit?: number;
}

export interface AboutHighlight {
  title: string;
  text: string;
}

export interface AboutBlockData {
  eyebrow: string;
  title: string;
  description: string;
  highlights: AboutHighlight[];
}

export interface ContactBlockData {
  eyebrow: string;
  title: string;
  whatsapp_label: string;
  whatsapp_number: string;
  whatsapp_url: string;
  privacy_note: string;
  form_title: string;
  submit_label: string;
}

export interface CtaBlockData {
  title: string;
  subtitle: string;
  primary_cta: BlockCta;
  secondary_cta: BlockCta;
}

export interface PageBlockRecord<TData> {
  id: number;
  key: string;
  type: string;
  data: TData;
}

export interface PageBlockEnvelope<TData> {
  success: boolean;
  message: string;
  data: PageBlockRecord<TData> | TData;
  meta?: Record<string, unknown>;
}
```

---

## 4. Query Keys, API Client & Hook

### A. `src/lib/api/query-keys.ts`
Add `pages` so `queryKeys.pages.block(slug, blockKey)` is typed:

```ts
pages: {
  all: ["pages"] as const,
  block: (slug: string, blockKey: string) =>
    ["pages", slug, "blocks", blockKey] as const,
},
```

### B. `src/lib/api/pages.ts`
Unwrap `record.data` cleanly so callers receive `TData`:

```ts
import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type { PageBlockEnvelope, PageBlockRecord } from "@/types/page-block";

function isPageBlockRecord<TData>(
  value: unknown
): value is PageBlockRecord<TData> {
  return (
    typeof value === "object" &&
    value !== null &&
    "data" in value &&
    typeof (value as PageBlockRecord<TData>).data === "object" &&
    (value as PageBlockRecord<TData>).data !== null
  );
}

export async function getPageBlock<TData>(
  slug: string,
  blockKey: string,
  options: AxiosRequestOptions = {}
): Promise<TData> {
  const encodedSlug = encodeURIComponent(slug);
  const encodedKey = encodeURIComponent(blockKey);

  const response = await getApi<
    PageBlockEnvelope<TData> | PageBlockRecord<TData> | TData
  >(`/pages/${encodedSlug}/blocks/${encodedKey}`, options);

  const outer =
    typeof response === "object" && response !== null && "data" in response
      ? (response as PageBlockEnvelope<TData>).data
      : response;

  if (isPageBlockRecord<TData>(outer)) {
    return outer.data;
  }

  return outer as TData;
}
```

Export `./pages` from `src/lib/api/index.ts`.

### C. `src/features/landing/hooks/usePageBlock.ts`
Use `NonFunctionGuard<TData>` and only pass `placeholderData` when `fallbackData !== undefined`:

```ts
"use client";

import { useQuery, type NonFunctionGuard } from "@tanstack/react-query";
import { getPageBlock, queryKeys } from "@/lib/api";

interface UsePageBlockOptions<TData> {
  fallbackData?: NonFunctionGuard<TData>;
  enabled?: boolean;
}

export function usePageBlock<TData>(
  slug: string,
  blockKey: string,
  options: UsePageBlockOptions<TData> = {}
) {
  const { fallbackData, enabled = true } = options;

  return useQuery({
    queryKey: queryKeys.pages.block(slug, blockKey),
    queryFn: ({ signal }) => getPageBlock<TData>(slug, blockKey, { signal }),
    ...(fallbackData !== undefined ? { placeholderData: fallbackData } : {}),
    staleTime: 1000 * 60 * 10,
    enabled: Boolean(slug && blockKey) && enabled,
  });
}
```

---

## 5. Section-by-Section Wiring & Mock Data Removal Instructions

For **every** section below:
1. Call `usePageBlock<BlockData>("home", "<key>")`.
2. **Remove hardcoded/mock arrays and copy** that are now supplied by the API (`steps`, `stats.items`, `comparison.rows`, `showcase.items`, `pbx.points`, `problem_solution.points`, `about.highlights`, headings, subtitles, descriptions, labels, and CTA `label`/`url`).
3. Keep structural UI elements (icons, animations, layout classes, interactive tabs/toggles, and live data components like pricing plans, blog posts, or FAQ entries fetched from their dedicated endpoints).
4. Handle loading/empty states safely without rendering stale mock arrays as primary data.

### 1. `hero` -> `usePageBlock<HeroBlockData>("home", "hero")`
- `badge_label` -> top pill badge label
- `badge_text` -> top pill badge text
- `title` -> main `<h1>` text
- `description` -> hero lead paragraph
- `primary_cta.label` & `primary_cta.url` -> primary action button
- `secondary_cta.label` & `secondary_cta.url` -> secondary action button
- `note` -> trial/note line below CTAs
- `stats` (`Array<{ value: string; label: string }>`) -> hero metric strip items (remove hardcoded hero stat arrays)

### 2. `partners` -> `usePageBlock<PartnersBlockData>("home", "partners")`
- `eyebrow` -> section eyebrow
- `title` -> section title
- `subtitle` -> section subtitle

### 3. `problem_solution` -> `usePageBlock<ProblemSolutionBlockData>("home", "problem_solution")`
- `eyebrow` -> section eyebrow
- `title` -> section title
- `subtitle` -> section subtitle
- `before_label` -> toggle / badge label for "before" state
- `after_label` -> toggle / badge label for "after" state
- `after_title` -> heading for "after" state
- `points` (`string[]`) -> bullet list items for "after" state (remove hardcoded `AFTER` mock list)

### 4. `showcase` -> `usePageBlock<ShowcaseBlockData>("home", "showcase")`
- `eyebrow`, `title`, `subtitle` -> section header
- `items` (`Array<{ title: string; description: string; points: string[] }>`) -> showcase cards/tabs/blocks (remove hardcoded showcase mock items)
- `footer_text` -> footer text
- `footer_cta.label` & `footer_cta.url` -> footer CTA button/link

### 5. `features_explorer` -> `usePageBlock<FeaturesExplorerBlockData>("home", "features_explorer")`
- `eyebrow`, `title`, `subtitle` -> explorer section header
- `cta.label` & `cta.url` -> explorer CTA button/link

### 6. `pbx` -> `usePageBlock<PbxBlockData>("home", "pbx")`
- `eyebrow`, `title`, `description` -> PBX section copy
- `points` (`string[]`) -> PBX feature/capability list items (remove hardcoded PBX feature list)

### 7. `steps` -> `usePageBlock<StepsBlockData>("home", "steps")`
- `eyebrow`, `title` -> steps section header
- `steps` (`Array<{ title: string; description: string }>`) -> numbered step cards (remove `LANDING_STEPS` / hardcoded step arrays)

### 8. `stats` -> `usePageBlock<StatsBlockData>("home", "stats")`
- `items` (`Array<{ value: string; label: string }>`) -> stats band counters/cards (remove `LANDING_STATS` / hardcoded stat items)

### 9. `comparison` -> `usePageBlock<ComparisonBlockData>("home", "comparison")`
- `eyebrow`, `title` -> comparison section header
- `feature_label` -> first column header
- `us_label` -> Saleszawy column header
- `them_label` -> legacy / Excel column header
- `rows` (`Array<{ feature: string; us: string; them: string }>`) -> comparison table/grid rows (remove `COMPARISON_ROWS` / hardcoded comparison rows)

### 10. `pricing` -> `usePageBlock<PricingBlockData>("home", "pricing")`
- `eyebrow`, `title`, `subtitle` -> pricing section header
- `monthly_label` -> monthly billing toggle label
- `yearly_label` -> yearly billing toggle label
- `yearly_badge` -> discount badge on yearly billing (e.g. `"وفر 20%"`)
- *(Keep plans data coming from the plans API/hook—do not mock pricing plans.)*

### 11. `integrations` -> `usePageBlock<IntegrationsBlockData>("home", "integrations")`
- `eyebrow`, `title` -> integrations section header

### 12. `faq` -> `usePageBlock<FaqBlockData>("home", "faq")`
- `eyebrow`, `title` -> FAQ section header
- `group` (optional, e.g. `"home"`) -> pass to FAQ query/filter if supported by the FAQs endpoint/hook

### 13. `blog` -> `usePageBlock<BlogBlockData>("home", "blog")`
- `eyebrow`, `title` -> blog section header
- `limit` (optional, e.g. `3`) -> pass to posts list query (`{ limit }`) when fetching recent posts

### 14. `about` -> `usePageBlock<AboutBlockData>("home", "about")`
- `eyebrow`, `title`, `description` -> about section copy
- `highlights` (`Array<{ title: string; text: string }>`) -> highlight cards/items (remove hardcoded highlight items)

### 15. `contact` -> `usePageBlock<ContactBlockData>("home", "contact")`
- `eyebrow`, `title` -> contact section header
- `whatsapp_label`, `whatsapp_number`, `whatsapp_url` -> WhatsApp contact link and display details
- `privacy_note` -> privacy notice below/inside form
- `form_title` -> contact form heading
- `submit_label` -> form submit button text

### 16. `cta` -> `usePageBlock<CtaBlockData>("home", "cta")`
- `title`, `subtitle` -> final CTA banner heading and subtitle
- `primary_cta.label` & `primary_cta.url` -> primary CTA button
- `secondary_cta.label` & `secondary_cta.url` -> secondary CTA button

---

## 6. Verification Checklist for Antigravity

- [ ] `queryKeys.pages.block("home", key)` exists and compiles with zero TypeScript errors.
- [ ] `getPageBlock` unwraps `record.data` so `usePageBlock<T>("home", key)` returns the inner `data` object directly.
- [ ] All 16 block keys (`hero`, `partners`, `problem_solution`, `showcase`, `features_explorer`, `pbx`, `steps`, `stats`, `comparison`, `pricing`, `integrations`, `faq`, `blog`, `about`, `contact`, `cta`) match the exact keys above.
- [ ] Hardcoded/mock section copy and arrays (`steps`, `stats.items`, `comparison.rows`, `showcase.items`, `pbx.points`, `problem_solution.points`, `about.highlights`) are removed in favor of API responses.
- [ ] `npm run typecheck` / `tsc --noEmit` and `npm run build` pass cleanly.