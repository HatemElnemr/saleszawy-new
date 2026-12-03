Audit and optimize the performance of this Next.js / TypeScript application (`saleszawy-new`, Arabic `dir="rtl"` SaaS sales platform) with a strong focus on **lazy loading**, bundle splitting, Core Web Vitals (LCP, INP, CLS), and responsive/RTL layout stability. Do not break existing functionality, RTL layout (`dir="rtl"`), or visual design tokens.

### 1. Lazy Loading (Images, Components, Data & Scripts)
- **Images (`next/image`):**
  - Replace raw `<img>` tags with `next/image` where appropriate, setting explicit `width`/`height` or `fill` with `sizes` to prevent CLS.
  - Ensure below-the-fold images lazy-load by default (`loading="lazy"` unless `priority` is explicitly required).
  - Mark **only** the primary above-the-fold hero/LCP visual (if any) with high priority so non-critical assets do not compete for bandwidth.
- **Below-the-Fold & Interactive Components (`next/dynamic` & `React.lazy`):**
  - Dynamically import heavy or below-the-fold sections, interactive demos/widgets, modals, drawers, charts/3D/animation modules, and secondary feature blocks using `next/dynamic` (with clean matching skeleton fallbacks so layout shift stays near zero).
  - Use `ssr: false` *only* for components that strictly depend on browser-only APIs (`window`, `document`, canvas/WebGL/DOM measurements).
- **Third-Party Scripts (`next/script`):**
  - Defer analytics, chat widgets, or non-critical scripts using `strategy="lazyOnload"` or `strategy="afterInteractive"` rather than blocking initial render.
- **Data & Route Prefetching:**
  - Audit data fetching and state so non-critical secondary data does not block initial render, and avoid unnecessary eager fetching on routes/tabs that are not open.

### 2. Server Components vs. Client Components & Bundle Size
- Audit `'use client'` boundaries across pages (`/`, `/features`, `/pricing`, etc.) and feature components. Keep static text, layout shells, and non-interactive sections as **Server Components** so less JavaScript ships to the client.
- Identify large dependencies or unused imports/code; prefer modular imports and lightweight alternatives where applicable.
- Keep animations smooth and GPU-composited (`transform`, `opacity`) and avoid heavy layout thrashing or large synchronous main-thread work (to keep **INP** low).

### 3. RTL Layout, Responsiveness & CLS Prevention
- Preserve `lang="ar"` and `dir="rtl"` across layouts and components.
- Verify no horizontal overflow (`100vw` / unintended `overflow-x`) occurs on mobile (`375px`–`390px`), tablet (`768px`), or desktop (`1440px`), especially on pricing toggles, cards, grids, and navbars.
- Reserve exact dimensions/aspect ratios for dynamic content, lazy-loaded chunks, and custom Arabic/Latin fonts so **CLS** remains minimal.

### 4. SEO & Metadata Hygiene
- Check `Metadata` / Open Graph configuration so `og:url` and canonical URLs do not hardcode a mismatched domain when deployed to preview/production environments, and keep headings (`h1`–`h6`) and semantic landmarks clean.

### Output Requirements
1. Inspect the codebase first and list the exact bottlenecks found (large client components, unoptimized images, eager heavy imports, layout/RTL issues).
2. Implement the optimizations cleanly in small, well-typed TypeScript changes following the repository's existing folder/component conventions.
3. Summarize every file changed, what was lazy-loaded or optimized, and any follow-up checks needed (such as bundle analysis or Lighthouse/browser testing).