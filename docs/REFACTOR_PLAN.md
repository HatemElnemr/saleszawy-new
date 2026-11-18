# Saleszawy Architecture Audit & Refactor Plan

> **Branch:** `refactor/solid-server-first`  
> **Target Framework:** Next.js 16.4.6 (App Router, Turbopack, Cache Components, Partial Prerendering) + React 19.3.0 + TypeScript 5  
> **Status:** Step 1 Completed (Audit & Plan). Awaiting Approval before Step 2.

---

## 1. Complete File Audit (`src/**/*.ts*` — 69 Files)

| # | Path | Current | Why (Exact Hook / Event / Browser API / Library) | Target | Action to Take |
|---|---|---|---|---|---|
| 1 | `src/app/(auth)/layout.tsx` | `[C]` | `usePathname` (determines `/register` vs `/login` link) | `[S]` | Extract header auth link into `features/auth/components/AuthHeaderNav.client.tsx`. Remove unused `title`/`subtitle` props. Make layout a pure Server Component. |
| 2 | `src/app/(auth)/login/page.tsx` | `[C]` | `useState`, `onChange`, `onCheckedChange`, `onSubmit` | `[S]` | Convert page to Server Component with exported `metadata`. Extract form into `features/auth/components/LoginForm.client.tsx` using Server Action + `sonner` toast. |
| 3 | `src/app/(auth)/register/page.tsx` | `[C]` | `useState`, `onChange`, `onClick`, `onKeyDown`, `onSubmit` | `[S]` | Convert page to Server Component with exported `metadata`. Extract form into `features/auth/components/RegisterForm.client.tsx` using Server Action. |
| 4 | `src/app/(marketing)/about/page.tsx` | `[C]` | `useState`, `onChange`, `onSubmit`, `window.open` | `[S]` | Convert page to Server Component with exported `metadata`. Extract consultation form into `features/about/components/AboutForm.client.tsx`. Clean unused imports (`LuArrowRight`, `Link`). |
| 5 | `src/app/(marketing)/blog/[slug]/page.tsx` | `[C]` | `useParams`, `useState`, `onClick`, `navigator.clipboard`, `window.location` | `[S]` | Convert page to async Server Component using `params: Promise<{ slug: string }>`. Add `generateMetadata` and `generateStaticParams`. Extract `CopyLinkButton.client.tsx`. |
| 6 | `src/app/(marketing)/blog/page.tsx` | `[C]` | `useState`, `onChange`, `onClick` | `[S]` | Convert page to Server Component reading `searchParams: Promise<{ category?: string; q?: string }>`. Add exported `metadata`. Extract `BlogSearch.client.tsx` & `CategoryPills.client.tsx`. |
| 7 | `src/app/(marketing)/docs/ai-features/agent/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>` and `<DocsSection>` components. Keep server-rendered. |
| 8 | `src/app/(marketing)/docs/ai-features/analysis/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>` and `<DocsSection>` components. Keep server-rendered. |
| 9 | `src/app/(marketing)/docs/ai-features/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 10 | `src/app/(marketing)/docs/ai-features/recommendations/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>` and `<DocsSection>`. Keep server-rendered. |
| 11 | `src/app/(marketing)/docs/analytics/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>` and `<DocsSection>`. Keep server-rendered. |
| 12 | `src/app/(marketing)/docs/api/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>` and extracted `<CodeBlock>`. Keep server-rendered. |
| 13 | `src/app/(marketing)/docs/crm/database/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 14 | `src/app/(marketing)/docs/crm/deals/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 15 | `src/app/(marketing)/docs/crm/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 16 | `src/app/(marketing)/docs/crm/segments/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 17 | `src/app/(marketing)/docs/faq/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 18 | `src/app/(marketing)/docs/integrations/email/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 19 | `src/app/(marketing)/docs/integrations/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 20 | `src/app/(marketing)/docs/integrations/whatsapp/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 21 | `src/app/(marketing)/docs/introduction/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 22 | `src/app/(marketing)/docs/layout.tsx` | `[C]` | `usePathname`, `useState`, `onClick` | `[S]` | Move `navItems` to `features/docs/data/nav.ts`. Extract sidebar & mobile drawer into `features/docs/components/DocsSidebar.client.tsx`. Make layout a Server Component. |
| 23 | `src/app/(marketing)/docs/messaging/auto-reply/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 24 | `src/app/(marketing)/docs/messaging/channels/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 25 | `src/app/(marketing)/docs/messaging/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 26 | `src/app/(marketing)/docs/messaging/templates/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 27 | `src/app/(marketing)/docs/notifications/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 28 | `src/app/(marketing)/docs/page.tsx` | `[S]` | nothing | `[S]` | Hub page: keep `[S]`, extract static card lists into `features/docs/data/hub.ts`. Export `metadata`. |
| 29 | `src/app/(marketing)/docs/pricing/page.tsx` | `[C]` | `useState`, `onClick` | `[S]` | Convert page to Server Component with exported `metadata`. Extract plan/cycle switcher into a small client toggle or redirect to canonical pricing. Remove unused `LuCreditCard`. |
| 30 | `src/app/(marketing)/docs/quickstart/first-chat/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 31 | `src/app/(marketing)/docs/quickstart/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 32 | `src/app/(marketing)/docs/quickstart/register/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 33 | `src/app/(marketing)/docs/quickstart/setup/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 34 | `src/app/(marketing)/docs/security/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 35 | `src/app/(marketing)/docs/settings/page.tsx` | `[S]` | nothing | `[S]` | Refactor page body to use shared `<DocsPageShell>`. Keep server-rendered. |
| 36 | `src/app/(marketing)/features/page.tsx` | `[C]` | `useState`, `onClick`, `framer-motion` | `[S]` | Convert page to Server Component with exported `metadata`. Move tabs state to `features/features/components/FeatureTabs.client.tsx`. Extract data to `features/features/data/features.ts`. |
| 37 | `src/app/(marketing)/layout.tsx` | `[S]` | nothing | `[S]` | Keep Server Component. Compose refactored `Nav`, `FinalCta`, `Footer`, `WhatsAppFab`. |
| 38 | `src/app/(marketing)/page.tsx` | `[S]` | nothing | `[S]` | Keep Server Component. Exports home metadata. Composes refactored landing sections. |
| 39 | `src/app/(marketing)/pricing/page.tsx` | `[C]` | `useState`, `onClick`, `framer-motion` | `[S]` | Convert page to Server Component with exported `metadata`. Extract `BillingToggle.client.tsx`. Consume canonical `PLANS` from `features/pricing/data/plans.ts`. Remove unused `LuArrowRight`. |
| 40 | `src/app/layout.tsx` | `[S]` | nothing | `[S]` | Keep root Server Component (fonts, Toaster, html/body dir="rtl"). |
| 41 | `src/components/auth/Footer.tsx` | `[S]` | nothing | `[S]` | Unused duplicate of `(auth)/layout.tsx` inline footer. Move to `features/auth/components/AuthFooter.tsx` and import in `(auth)/layout.tsx`. |
| 42 | `src/components/landing/AboutContact.tsx` | `[C]` | `useState`, `onChange`, `onSubmit`, `window.open` | `[S]` / `[C]` | Split into `About.tsx` (`[S]`) and `Contact.tsx` (`[S]`) + `ContactForm.client.tsx` (`[C]`). |
| 43 | `src/components/landing/BeforeAfter.tsx` | `[C]` | `useState`, `onClick`, `framer-motion` | `[C]` | Keep `[C]` as an interactive before/after comparison slider. Move to `features/landing/components/BeforeAfter.client.tsx`. |
| 44 | `src/components/landing/Capabilities.tsx` | `[C]` | `useMemo`, `useState`, `onChange`, `onClick`, `onValueChange`, `framer-motion` | `[C]` | Keep `[C]`. Fix ESLint unescaped quotes on line 122. Move to `features/landing/components/Capabilities.client.tsx`. |
| 45 | `src/components/landing/Comparison.tsx` | `[S]` | nothing | `[S]` | Move comparison data array to `features/landing/data/comparison.ts`. Keep component server-rendered. |
| 46 | `src/components/landing/DashboardMockup.tsx` | `[S⚠]` | `useState`, `useEffect`, `onClick`, `framer-motion` (MISSING directive) | `[C]` | Add explicit `"use client"`. Split 5 components (`DashboardMockup`, `Kpi`, `CrmView`, `ChatView`, `DealView`) into dedicated files under `features/landing/components/DashboardMockup/`. |
| 47 | `src/components/landing/FaqBlog.tsx` | `[S]` | nothing | `[S]` | Split into `Faq.tsx` (`[S]`) and `BlogPreview.tsx` (`[S]`). Extract `FAQS` to `features/landing/data/faq.ts`. |
| 48 | `src/components/landing/Features.tsx` | `[C]` | `framer-motion` (no hooks or events) | `[S]` | Split 9 subcomponents into `features/landing/components/Features/`. Remove unused `LuSmartphone` and `MobileVisual`. Use `framer-motion/client` or motion wrappers. Make section `[S]`. |
| 49 | `src/components/landing/Footer.tsx` | `[C]` | `framer-motion` (no hooks or events) | `[S]` / `[C]` | Split into `FinalCta.tsx` (`[S]`), `LandingFooter.tsx` (`[S]`), and `WhatsAppFab.client.tsx` (`[C]`). |
| 50 | `src/components/landing/Hero.tsx` | `[C]` | `useRef`, `useScroll`, `useTransform`, `framer-motion` | `[S]` / `[C]` | Isolate scroll/transform effect into `HeroParallax.client.tsx`. Keep Hero headings, text, CTA buttons server-rendered. |
| 51 | `src/components/landing/Integrations.tsx` | `[S]` | nothing | `[S]` | Extract integrations array to `features/landing/data/integrations.ts`. Keep component `[S]`. |
| 52 | `src/components/landing/Logo.tsx` | `[S]` | nothing | `[S]` | Move to `src/components/shared/Logo.tsx`. Keep `[S]`. |
| 53 | `src/components/landing/Logos.tsx` | `[S]` | nothing | `[S]` | Extract logos data to `features/landing/data/logos.ts`. Keep `[S]`. |
| 54 | `src/components/landing/Nav.tsx` | `[C]` | `useScroll`, `useSpring`, `useMotionValueEvent`, `useState`, `onOpenChange`, `onClick` | `[C]` | Keep `[C]`. Move to `features/landing/components/Nav.client.tsx`. |
| 55 | `src/components/landing/Pbx.tsx` | `[C]` | `framer-motion` (no hooks or events) | `[S]` | Remove unused `ease` import. Use motion client wrappers or `framer-motion/client`. Make section `[S]`. |
| 56 | `src/components/landing/Pricing.tsx` | `[C]` | `useState`, `onClick`, `framer-motion` | `[S]` / `[C]` | Replace duplicated `PLANS` with import from `features/pricing/data/plans.ts`. Make `PricingSection.tsx` `[S]`, extract `BillingToggle.client.tsx` `[C]`. |
| 57 | `src/components/landing/SoliOrbit.tsx` | `[S⚠]` | `useState`, `useEffect`, `useRef`, `onClick`, `onMouseEnter`, `onMouseLeave`, `onFocus` | `[C]` | Add explicit `"use client"`. Move to `features/landing/components/SoliOrbit.client.tsx`. |
| 58 | `src/components/landing/StatsBand.tsx` | `[S]` | nothing | `[S]` | Move stats data array to `features/landing/data/stats.ts`. Keep `[S]`. |
| 59 | `src/components/landing/Steps.tsx` | `[C]` | `useRef`, `useScroll`, `useTransform`, `framer-motion` | `[C]` | Move steps data array to `features/landing/data/steps.ts`. Keep scroll animation in `features/landing/components/Steps.client.tsx`. |
| 60 | `src/components/landing/primitives.tsx` | `[C]` | `useRef`, `useInView`, `useEffect`, `useMotionValue`, `useTransform`, `onMouseMove` | `[S]` / `[C]` | Split: `Eyebrow.tsx` & `SectionHeading.tsx` -> `src/components/shared/` (`[S]`). `Reveal.client.tsx`, `CountUp.client.tsx`, `SpotlightCard.client.tsx` -> `src/components/motion/` (`[C]`). |
| 61 | `src/components/landing/site.tsx` | `[S]` | nothing (constants only, no JSX) | `[S]` | Rename to `src/config/site.ts`. |
| 62 | `src/components/ui/accordion.tsx` | `[S]` | Radix Accordion | `[S]` | Verified: Radix accordion dist includes `"use client"`. Leave as `[S]`. |
| 63 | `src/components/ui/button.tsx` | `[S]` | Radix Slot | `[S]` | Leave as `[S]`. |
| 64 | `src/components/ui/checkbox.tsx` | `[S]` | Radix Checkbox | `[S]` | Verified: Radix checkbox dist includes `"use client"`. Leave as `[S]`. |
| 65 | `src/components/ui/input.tsx` | `[S]` | Native HTML `<input>` | `[S]` | Leave as `[S]`. |
| 66 | `src/components/ui/label.tsx` | `[C]` | Radix Label | `[C]` | Leave as `[C]`. |
| 67 | `src/components/ui/sheet.tsx` | `[C]` | Radix Dialog | `[C]` | Leave as `[C]`. |
| 68 | `src/lib/api.ts` | `[S]` | fetch wrapper with `any` | `[S]` | Modularize into `src/lib/api/` (`client.ts`, `plans.ts`, `posts.ts`, `faqs.ts`, `leads.ts`, `soli.ts`). Replace `any` with strict DTOs from `src/types/`. Fix 5 ESLint errors. |
| 69 | `src/lib/utils.ts` | `[S]` | `cn()` clsx/twMerge helper | `[S]` | Leave as `[S]`. |

---

## 2. SOLID and DRY Violations with File & Line References

### 2.1 Single Responsibility Principle (SRP)
1. **`src/components/landing/Features.tsx` (lines 1–648):**  
   Contains 10 different components in one file: `Features`, `Feature`, `InboxVisual`, `AiVisual`, `BookingVisual`, `PipelineVisual`, `TicketVisual`, `IntegrationsVisual`, `MobileVisual`, and `RatingVisual`. Also contains inline mockup chat data and unneeded imports (`LuSmartphone` on line 18, `MobileVisual` on line 344).
2. **`src/components/landing/DashboardMockup.tsx` (lines 1–281):**  
   Contains 5 components: `DashboardMockup`, `Kpi`, `CrmView`, `ChatView`, `DealView`, plus active view switching and timer effects.
3. **`src/components/landing/Footer.tsx` (lines 1–102):**  
   Exports 3 distinct concerns: `FinalCta`, `Footer`, and `WhatsAppFab`.
4. **`src/components/landing/AboutContact.tsx` (lines 1–166):**  
   Combines `About` presentation and `Contact` lead form with WhatsApp text formatting.
5. **`src/components/landing/FaqBlog.tsx` (lines 1–103):**  
   Combines FAQ accordion and Blog preview cards with inline data in a single file.
6. **`src/components/landing/primitives.tsx` (lines 1–120):**  
   Combines motion wrappers (`Reveal`, `CountUp`, `SpotlightCard`) and presentational headings (`Eyebrow`, `SectionHeading`). This forces consumers of simple headers to pull client-side animation code.
7. **`src/app/(marketing)/blog/page.tsx` (lines 1–452):**  
   Mixes static article datasets, category definitions, popular tags, search/filter state, featured article hero, article grid, and newsletter subscription form in one 452-line client file.
8. **`src/app/(marketing)/blog/[slug]/page.tsx` (lines 1–148):**  
   Mixes breadcrumb UI, copy-to-clipboard browser logic, article content, table of contents, author profile, and related articles in one client component without metadata.
9. **`src/app/(auth)/login/page.tsx` (lines 1–152) & `src/app/(auth)/register/page.tsx` (lines 1–380):**  
   Whole pages are client components mixing layout, header, form fields, password validation, plan selection, and submit handlers.
10. **`src/app/(marketing)/docs/layout.tsx` (lines 1–262):**  
    Contains the entire documentation site hierarchy (`navItems`), active route parsing, mobile sheet controls, and layout shell.

### 2.2 Open / Closed Principle (OCP)
1. **`src/components/landing/Features.tsx`:** Features and their visual illustrations are hardcoded in switch statements and inline arrays. Adding a feature requires editing the component.
2. **`src/app/(marketing)/docs/layout.tsx` (lines 44–118):** Nav tree is hardcoded inside the layout file.
3. **`src/components/landing/Comparison.tsx` (lines 16–35):** Comparison table rows are hardcoded inside the component.
4. **`src/components/landing/Integrations.tsx` (lines 11–26):** Integration badges are hardcoded inside the component.

### 2.3 Liskov Substitution Principle (LSP)
1. **Docs subpages (~27 pages):** Re-implement breadcrumbs, header titles, meta time-to-read badges, and navigation cards ad-hoc with slight style variations rather than adhering to a shared `DocsPageShell` contract.

### 2.4 Interface Segregation Principle (ISP)
1. **`src/lib/api.ts` (lines 36–66):** All endpoints are attached to a single monolithic `api` object. Callers cannot import only what they need (`getPlans`, `submitLead`, etc.).
2. **`src/components/landing/site.tsx` (lines 1–24):** Bundles WhatsApp constants and `NAV_LINKS` together.

### 2.5 Dependency Inversion Principle (DIP)
1. **`src/lib/api.ts` is never imported:** 0 files in `src/` import `lib/api.ts`. Pages use hardcoded data directly.
2. **`any` types throughout `src/lib/api.ts` (lines 39, 43, 47, 51):** Causes 5 `@typescript-eslint/no-explicit-any` errors. No typed DTO interfaces exist.
3. **API Client environment binding:** Uses `process.env.NEXT_PUBLIC_API_URL` exclusively, which exposes API base URL details to client bundles when server fetches could use an internal base URL.

### 2.6 DRY (Don't Repeat Yourself) Violations
1. **`PLANS` and `COMMON` duplication:**
   - `src/components/landing/Pricing.tsx` (lines 28–34)
   - `src/app/(marketing)/pricing/page.tsx` (lines 33–85)
   Both define identical plan objects, prices, seats, and features.
2. **`Footer.tsx` duplication:**
   - `src/components/auth/Footer.tsx` (lines 4–18) is an exact duplicate of `src/app/(auth)/layout.tsx` (lines 61–70). Furthermore, `components/auth/Footer.tsx` is completely unused.
3. **About copy & consultation form duplication:**
   - `src/components/landing/AboutContact.tsx` (lines 20–67, 70–80)
   - `src/app/(marketing)/about/page.tsx` (lines 40–84, 26–32)
4. **Docs layout & shell markup duplication:**
   - Repeated across 27 docs pages (breadcrumbs, icon boxes, number badges, next/prev navigation cards).

### 2.7 Code Quality & Lint Errors on Baseline
- **`src/components/landing/Capabilities.tsx` (line 122):** 2 `react/no-unescaped-entities` errors.
- **`src/lib/api.ts` (lines 39, 43, 47, 51):** 5 `@typescript-eslint/no-explicit-any` errors.
- **15 unused variables / tags across codebase:**
  - `src/app/(auth)/layout.tsx` (lines 16, 17: `title`, `subtitle`)
  - `src/app/(marketing)/about/page.tsx` (lines 11, 20: `LuArrowRight`, `Link`)
  - `src/app/(marketing)/blog/[slug]/page.tsx` (line 22: unused `slug`, raw `<img>`)
  - `src/app/(marketing)/blog/page.tsx` (line 5: unused `Image`, raw `<img>`)
  - `src/app/(marketing)/docs/pricing/page.tsx` (line 6: `LuCreditCard`)
  - `src/app/(marketing)/pricing/page.tsx` (line 9: `LuArrowRight`)
  - `src/components/landing/Features.tsx` (lines 18, 344: `LuSmartphone`, `MobileVisual`)
  - `src/components/landing/Pbx.tsx` (line 3: `ease`)

---

## 3. Final Target Folder Tree

```
src/
├── app/                                        # Next.js App Router (Thin composition + Metadata + Data Fetching)
│   ├── layout.tsx                              [S] Root layout (fonts, Toaster, RTL)
│   ├── globals.css
│   ├── (auth)/
│   │   ├── layout.tsx                          [S] Server Component layout + <AuthHeaderNav.client/>
│   │   ├── login/page.tsx                      [S] Metadata + <LoginForm.client/>
│   │   └── register/page.tsx                   [S] Metadata + <RegisterForm.client/>
│   └── (marketing)/
│       ├── layout.tsx                          [S] Server Component layout
│       ├── page.tsx                            [S] Home metadata + Section composition
│       ├── about/page.tsx                      [S] Metadata + <AboutForm.client/>
│       ├── features/page.tsx                   [S] Metadata + <FeatureTabs.client/>
│       ├── pricing/page.tsx                    [S] Metadata + <BillingToggle.client/>
│       ├── blog/
│       │   ├── page.tsx                        [S] URL searchParams + Metadata + Blog grid
│       │   └── [slug]/page.tsx                 [S] generateMetadata + generateStaticParams + <CopyLinkButton.client/>
│       └── docs/
│           ├── layout.tsx                      [S] Server Component layout + <DocsSidebar.client/>
│           ├── page.tsx                        [S] Docs hub page
│           ├── introduction/page.tsx           [S]
│           ├── quickstart/                     [S] (page.tsx, register, setup, first-chat)
│           ├── crm/                            [S] (page.tsx, database, deals, segments)
│           ├── messaging/                      [S] (page.tsx, channels, templates, auto-reply)
│           ├── ai-features/                    [S] (page.tsx, agent, analysis, recommendations)
│           ├── integrations/                   [S] (page.tsx, whatsapp, email)
│           ├── analytics/page.tsx              [S]
│           ├── notifications/page.tsx          [S]
│           ├── pricing/page.tsx                [S] Metadata + <DocsPricingToggle.client/>
│           ├── settings/page.tsx               [S]
│           ├── security/page.tsx               [S]
│           ├── api/page.tsx                    [S]
│           └── faq/page.tsx                    [S]
│
├── features/                                   # Domain Features (Components, Data, Types, Actions)
│   ├── auth/
│   │   ├── actions.ts                          # Server Actions for login / registration
│   │   ├── components/
│   │   │   ├── AuthHeaderNav.client.tsx        # Active route indicator for header
│   │   │   ├── AuthFooter.tsx                  # Shared clean auth footer
│   │   │   ├── LoginForm.client.tsx            # Client form island with sonner toasts
│   │   │   └── RegisterForm.client.tsx         # Client form island with plan selection
│   │   └── types.ts
│   │
│   ├── landing/
│   │   ├── components/                         # Exactly one component per file
│   │   │   ├── Hero/
│   │   │   │   ├── Hero.tsx                    # [S] Hero section content
│   │   │   │   └── HeroParallax.client.tsx     # [C] Parallax & scroll wrapper
│   │   │   ├── Features/
│   │   │   │   ├── FeaturesSection.tsx         # [S] Section container
│   │   │   │   ├── FeatureCard.tsx             # [S] Feature card
│   │   │   │   └── visuals/                    # [S]/[C] Visual mockups (InboxVisual, AiVisual, etc.)
│   │   │   ├── DashboardMockup/
│   │   │   │   ├── index.client.tsx            # [C] Dashboard switcher
│   │   │   │   ├── Kpi.tsx
│   │   │   │   ├── CrmView.tsx
│   │   │   │   ├── ChatView.tsx
│   │   │   │   └── DealView.tsx
│   │   │   ├── SoliOrbit.client.tsx            # [C] Soli interactive orbit
│   │   │   ├── BeforeAfter.client.tsx          # [C] Interactive slider
│   │   │   ├── Capabilities.client.tsx         # [C] Interactive simulator
│   │   │   ├── ComparisonSection.tsx           # [S]
│   │   │   ├── IntegrationsSection.tsx         # [S]
│   │   │   ├── StatsBandSection.tsx            # [S]
│   │   │   ├── Steps.client.tsx                # [C]
│   │   │   ├── PbxSection.tsx                  # [S]
│   │   │   ├── FaqSection.tsx                  # [S]
│   │   │   ├── BlogPreviewSection.tsx          # [S]
│   │   │   ├── AboutSection.tsx                # [S]
│   │   │   ├── ContactSection.tsx              # [S]
│   │   │   ├── ContactForm.client.tsx          # [C]
│   │   │   ├── FinalCta.tsx                    # [S]
│   │   │   ├── LandingFooter.tsx               # [S]
│   │   │   ├── WhatsAppFab.client.tsx          # [C]
│   │   │   └── Nav.client.tsx                  # [C]
│   │   └── data/                               # Typed data sources
│   │       ├── features.ts
│   │       ├── faq.ts
│   │       ├── steps.ts
│   │       ├── logos.ts
│   │       ├── comparison.ts
│   │       ├── stats.ts
│   │       └── integrations.ts
│   │
│   ├── pricing/
│   │   ├── data/
│   │   │   └── plans.ts                        # SINGLE CANONICAL SOURCE OF TRUTH for PLANS/COMMON
│   │   ├── components/
│   │   │   ├── PricingSection.tsx              # [S] Reusable pricing section
│   │   │   ├── PricingCard.tsx                 # [S]
│   │   │   └── BillingToggle.client.tsx        # [C] Monthly/Annual pill switcher
│   │   └── types.ts
│   │
│   ├── blog/
│   │   ├── data/
│   │   │   └── articles.ts                     # Single source of truth for mock/static posts
│   │   ├── components/
│   │   │   ├── BlogFilters.client.tsx          # [C] Search input and category selector
│   │   │   ├── FeaturedPostCard.tsx            # [S]
│   │   │   ├── ArticleCard.tsx                 # [S]
│   │   │   └── CopyLinkButton.client.tsx       # [C]
│   │   └── types.ts
│   │
│   ├── about/
│   │   └── components/
│   │       └── AboutForm.client.tsx            # [C] Consultation form
│   │
│   └── docs/
│       ├── data/
│       │   ├── nav.ts                          # Single source of truth for navItems hierarchy
│       │   └── hub.ts                          # Hub shortcut cards
│       ├── components/
│       │   ├── DocsSidebar.client.tsx          # [C] Active route highlighting & mobile menu
│       │   ├── DocsPageShell.tsx               # [S] Standard shell (breadcrumbs, meta bar, navigation)
│       │   ├── DocsSection.tsx                 # [S] Numbered section card
│       │   ├── Callout.tsx                     # [S] Note/Tip/Warning callout box
│       │   └── CodeBlock.tsx                   # [S] Syntax/code box
│       └── types.ts
│
├── components/
│   ├── ui/                                     # Radix / shadcn primitives (unchanged API)
│   ├── motion/                                 # Small client-only motion wrappers
│   │   ├── Reveal.client.tsx
│   │   ├── CountUp.client.tsx
│   │   └── SpotlightCard.client.tsx
│   └── shared/                                 # Server-safe presentational primitives
│       ├── Eyebrow.tsx                         # [S]
│       ├── SectionHeading.tsx                  # [S]
│       └── Logo.tsx                            # [S]
│
├── config/
│   └── site.ts                                 # Site metadata, WhatsApp config, NAV_LINKS
│
├── lib/
│   ├── api/                                    # Typed API layer (no `any`, server/client split)
│   │   ├── client.ts                           # Base fetch wrapper with error handling
│   │   ├── plans.ts                            # getPlans()
│   │   ├── posts.ts                            # getPosts(), getPostBySlug()
│   │   ├── faqs.ts                             # getFaqs()
│   │   ├── leads.ts                            # submitLead()
│   │   └── soli.ts                             # testSoliDemo()
│   └── utils.ts                                # cn() helper
│
└── types/                                      # Shared TypeScript DTOs
    ├── api.ts
    ├── plan.ts
    ├── post.ts
    ├── faq.ts
    └── lead.ts
```

---

## 4. Execution Steps (Post-Approval)

- **Step 2: Types, Config & API Layer**
  - Create `src/types/` (`api.ts`, `plan.ts`, `post.ts`, `faq.ts`, `lead.ts`).
  - Migrate `src/components/landing/site.tsx` -> `src/config/site.ts`.
  - Refactor `src/lib/api.ts` into modular, typed `src/lib/api/*` modules with zero `any`.
  - Verify: `npx tsc --noEmit`, `npm run lint`, `npm run build`. Commit: `refactor(api): modularize and type API layer`.

- **Step 3: Shared Primitives & Motion Wrappers**
  - Split `src/components/landing/primitives.tsx` into:
    - `src/components/shared/Eyebrow.tsx` (`[S]`)
    - `src/components/shared/SectionHeading.tsx` (`[S]`)
    - `src/components/shared/Logo.tsx` (`[S]`)
    - `src/components/motion/Reveal.client.tsx` (`[C]`)
    - `src/components/motion/CountUp.client.tsx` (`[C]`)
    - `src/components/motion/SpotlightCard.client.tsx` (`[C]`)
  - Fix unescaped entities in `Capabilities.tsx`.
  - Verify: `npx tsc --noEmit`, `npm run lint`, `npm run build`. Commit: `refactor(ui): extract server-safe shared primitives and motion wrappers`.

- **Step 4: Pricing & Single Source of Truth**
  - Create `src/features/pricing/data/plans.ts` and `types.ts`.
  - Remove duplicated `PLANS` and `COMMON` from `landing/Pricing.tsx` and `app/(marketing)/pricing/page.tsx`.
  - Convert `src/app/(marketing)/pricing/page.tsx` to Server Component with exported `metadata` and extract `BillingToggle.client.tsx`.
  - Verify: `npx tsc --noEmit`, `npm run lint`, `npm run build`. Commit: `refactor(pricing): consolidate plans source of truth and convert page to server component`.

- **Step 5: Auth Domain & Layout Refactoring**
  - Extract `src/features/auth/` (`actions.ts`, `AuthHeaderNav.client.tsx`, `LoginForm.client.tsx`, `RegisterForm.client.tsx`, `AuthFooter.tsx`).
  - Convert `src/app/(auth)/layout.tsx`, `login/page.tsx`, and `register/page.tsx` to Server Components with exported `metadata`.
  - Remove orphaned duplicate `src/components/auth/Footer.tsx`.
  - Verify: `npx tsc --noEmit`, `npm run lint`, `npm run build`. Commit: `refactor(auth): server-first auth layout and pages with extracted form islands`.

- **Step 6: Blog Domain Refactoring**
  - Create `src/features/blog/` (`data/articles.ts`, `types.ts`, `components/BlogFilters.client.tsx`, `components/CopyLinkButton.client.tsx`).
  - Convert `src/app/(marketing)/blog/page.tsx` to Server Component reading `searchParams` with exported `metadata`.
  - Convert `src/app/(marketing)/blog/[slug]/page.tsx` to Server Component with `generateMetadata` and `generateStaticParams`.
  - Verify: `npx tsc --noEmit`, `npm run lint`, `npm run build`. Commit: `refactor(blog): server-first blog with searchParams and static params generation`.

- **Step 7: Landing Feature Decomposition**
  - Split `Features.tsx` (10 components) into `features/landing/components/Features/` and `features/landing/data/features.ts`.
  - Split `DashboardMockup.tsx` into `features/landing/components/DashboardMockup/` with explicit `"use client"`.
  - Split `Footer.tsx` into `FinalCta.tsx`, `LandingFooter.tsx`, `WhatsAppFab.client.tsx`.
  - Split `AboutContact.tsx` into `AboutSection.tsx` and `ContactSection.tsx` + `ContactForm.client.tsx`.
  - Split `FaqBlog.tsx` into `FaqSection.tsx` and `BlogPreviewSection.tsx`.
  - Add explicit `"use client"` to `SoliOrbit.client.tsx`.
  - Extract data to `features/landing/data/*.ts` (`comparison.ts`, `faq.ts`, `integrations.ts`, `logos.ts`, `stats.ts`, `steps.ts`).
  - Verify: `npx tsc --noEmit`, `npm run lint`, `npm run build`. Commit: `refactor(landing): decompose multi-component files and data sources`.

- **Step 8: Docs Domain & Shell Extraction**
  - Move docs hierarchy to `features/docs/data/nav.ts`.
  - Convert `src/app/(marketing)/docs/layout.tsx` to Server Component with `DocsSidebar.client.tsx`.
  - Create `DocsPageShell.tsx`, `DocsSection.tsx`, `Callout.tsx`, `CodeBlock.tsx`.
  - Refactor docs subpages to use the shared shell.
  - Convert `src/app/(marketing)/docs/pricing/page.tsx` to Server Component with `metadata`.
  - Verify: `npx tsc --noEmit`, `npm run lint`, `npm run build`. Commit: `refactor(docs): extract docs shell and convert layout to server component`.

- **Step 9: Final Quality Gate & Verification**
  - Full run of `npx tsc --noEmit`, `npm run lint`, `npm run build`.
  - Validate zero errors and compare client JS bundle output before/after.
