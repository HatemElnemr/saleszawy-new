# Pricing Feature

The marketing pricing route and landing pricing section load plan data from `/plans?currency=EGP`.

## Overview

- **Data**: `hooks/usePricingPlans.ts` fetches plans and maps API DTOs into the pricing UI model. `data/plans.ts` keeps shared feature labels for plans that do not provide their own.
- **Components**: `PricingGrid.client.tsx` handles billing selection and animated plan prices; `PricingPageContent.client.tsx` renders the full marketing pricing page.
- **Route**: `src/app/(marketing)/pricing/page.tsx` provides metadata and composes the pricing feature.

## Extending Plans

Manage plans through the API. `getPlans` calls `/plans` and passes the selected currency as a query parameter; the feature hook currently requests EGP.

## Verification

Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
