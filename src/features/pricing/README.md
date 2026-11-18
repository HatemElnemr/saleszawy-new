# Pricing Feature

The pricing page is a Server Component that composes canonical static plan data with the interactive pricing grid.

## Overview

- **Data**: `data/plans.ts` owns the plan list and shared feature list; `types.ts` defines the plan shape.
- **Components**: `PricingGrid.client.tsx` handles billing selection and animated plan prices; `BillingToggle.client.tsx` renders the toggle.
- **Route**: `src/app/(marketing)/pricing/page.tsx` provides metadata and renders the grid with the shared plans.

## Extending Plans

Add a plan to `data/plans.ts` using the `PricingPlan` type. If plans move to an API, use the typed server API modules under `src/lib/api/`.

## Verification

Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
