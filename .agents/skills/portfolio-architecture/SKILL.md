---
name: portfolio-architecture
description: Use when changing Next.js routes, shared layouts, navigation, page composition, reusable components, or project architecture in this portfolio.
---

# Portfolio architecture

1. This is a Next.js 16 App Router project (`app/`). Confirm the current routes (`/`, `/about`, `/certifications`, `/leadership`, `/videos`, `/projects`, `/projects/[slug]`, `/publications`, `/blog/[slug]`, plus `app/error.tsx`, `app/blog/error.tsx`, and `app/not-found.tsx`) before proposing changes. There is no `/blog` index route and no `/contact` route; the homepage is the blog listing.
2. Inspect only relevant layouts, route files, components, styles, and package scripts.
3. Preserve the existing Markdown blog, Flowbite-based dark theme, Vercel setup, and established conventions.
4. Prefer one shared site shell/header and one reusable PageHero component. Pass page title and description as props/data.
5. Keep route-specific content in route pages and shared presentation in reusable components.
6. Avoid abstractions without a real repeated use case.
7. Do not add dependencies for functionality already available in the project or platform.
8. Preserve existing routes, slugs, metadata, and link behavior unless explicitly asked to change them.
9. For changes spanning multiple areas, inspect and return a short plan before editing.
10. Make the smallest coherent change and report touched files.
11. Shared Markdown rendering, field/date normalization, date formatting, and the duplicate-identity guard live in `lib/content-utils.ts`; keep domain types and loaders in `lib/posts.ts` and `lib/projects.ts`.

## Acceptance checks
- No duplicate navbar or hero implementations.
- Existing routes and blog URLs still work.
- Responsive and accessible behavior is retained.
- `npm run lint` passes and `npx tsc --noEmit --incremental false` reports no errors; run `npm run build` only when required, since it writes generated output to `.next/`.
- Generated output is never staged.
