# Genisoul — Phase 1 website

Premium human development and wellbeing website for Genisoul (Lahore, Pakistan).

## Stack
React 18 · TypeScript · Vite · Tailwind CSS v4 · React Router 6 · Lucide icons

## Run
```
npm install
npm run dev       # local development
npm run build     # production build to dist/
npm run preview   # serve the production build
```

## Structure
```
src/
  content/     structured content: site, navigation, services, pillars, founder, resources, programmes, images
  components/  ui/ (design primitives), home/ (homepage sections), shared components
  layouts/     Header, Footer, RootLayout
  pages/       one component per route (services/ holds the index + detail template)
  hooks/       useSeo, useReveal, useScrollToTop, useLockBodyScroll
  services/    enquiry adapter (preview mode; swap for Supabase later)
  utils/       cn, validation
  styles/      globals.css — design tokens (@theme) and utilities
```

## Editing content
All copy, services, articles, programmes and founder details live in `src/content/`.
- `founder.ts` — qualifications/experience/credentials are empty until confirmed. Empty arrays render "to be confirmed".
- `site.ts` — contact details are empty until verified; they render as "to be confirmed", never as fake values.
- `services.ts` / `programmes.ts` — `availability` controls the badge shown (`available`, `enquire`, `coming-soon`).
- `resources.ts` — articles with `status: 'draft'` are clearly labelled and `noindex`.
- `images.ts` — Unsplash placeholders; replace with commissioned photography.

## Brand
Logo: `public/brand/genisoul-logo.svg`. Tokens: `src/styles/globals.css` (`@theme`).

## Enquiry form
Runs in preview mode (`site.enquiryBackendConnected = false`). Nothing is transmitted or stored.
To connect a backend, implement an `EnquiryAdapter` in `src/services/enquiry.ts`.
