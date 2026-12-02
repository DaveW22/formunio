# Formunio

Formunio is a mobile-first fitness and wellbeing app under the Cynevor umbrella. The first version is a public demo that keeps fictional demo state in the browser; the account-backed Supabase schema is included for the next integration step. The name is provisional and has not been legally cleared.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. `npm run typecheck` validates TypeScript and `npm run build` creates the Vercel-ready production build.

Copy `.env.example` to `.env.local` when connecting Supabase. Apply `supabase/migrations/001_initial.sql` in a Supabase project. The migration enables row-level security on every personal-data table; authentication/server actions still need wiring before production use.

## Architecture and scope

- Next.js App Router + TypeScript + Tailwind CSS.
- `src/design-language/brand.ts` controls brand, metadata and visual tokens; see its README for rebranding guidance.
- Demo mode is explicit and separate from personal data. Workout state persists in `localStorage` so an unfinished session survives reloads.
- Draft privacy and terms pages are intentionally marked for legal review.

## Known limitations / follow-up

Authentication, server-side Supabase clients, export/delete flows, editable preferences, full workout history, and private progress-photo storage are scaffolded by the product direction but not yet connected in this first working slice. Add generated favicon/manifest assets from the same brand configuration as a build step when branding assets are supplied. No billing, wearables, social feed, or AI coaching is included.

## Deployment

Import the repository into Vercel, set the variables from `.env.example`, and deploy with the default Next.js settings. Do not add service-role credentials to client-exposed environment variables. No paid service was activated by this project.

## Branding workflow

Edit [`src/design-language/brand.ts`](./src/design-language/brand.ts) for the product name, Cynevor attribution, semantic light/dark colors, typography, visual density, motion, metadata, manifest settings and links. Replace logo, icon and social artwork in [`src/design-language/assets/`](./src/design-language/assets/). The Next.js build reads the configuration for metadata, manifest and CSS variables; run `npm run build` after asset changes to regenerate the built routes and metadata output. Static SVG asset files themselves are the source files and do not create PNG or native icon variants automatically.

The current demo screen still contains a few legacy utility classes and compatibility aliases while the existing interaction slice is migrated. New screens should use the semantic tokens documented in [`src/design-language/README.md`](./src/design-language/README.md) and the reusable primitives in [`src/components/ui.tsx`](./src/components/ui.tsx).
