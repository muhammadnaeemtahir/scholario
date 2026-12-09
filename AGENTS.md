<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project guidance

This file is the single source of truth for project conventions. `PROJECT.md` is the human-readable overview; if they disagree, this file wins. Optional procedures live in `.agents/skills/`, and task recipes live in `PROMPTS.md`.

## 1. Project and route map

- Reusable academic and technical portfolio starter, deployed on Vercel with zero configuration (no `vercel.json`).
- Routes: `/` (hero plus every post, newest first — the homepage is the blog listing), `/about`, `/certifications`, `/leadership`, `/videos`, `/projects`, `/projects/[slug]`, `/publications`, `/blog/[slug]`; plus `app/error.tsx`, `app/blog/error.tsx`, `app/not-found.tsx`, `app/sitemap.ts`, and `app/robots.ts`. There is no `/blog` index route and no `/contact` route.
- Shared UI lives in `app/components/`. Content lives in `content/blog/` and `content/projects/`. Loaders are `lib/posts.ts` and `lib/projects.ts`; shared Markdown rendering, field/date normalization, and content-identity validation live in `lib/content-utils.ts`.
- Site metadata and profile links are defined once in `lib/site.ts`.

## 2. Locked stack

- Next.js **16.4.6** App Router (`app/`), React **19.3.0**, strict TypeScript (`tsconfig.json`, alias `@/*` → `./*`), Turbopack dev.
- Tailwind CSS **4.3.3** with `@tailwindcss/turbopack` and `@tailwindcss/typography` — CSS-first, there is no `tailwind.config` file.
- Flowbite React **0.12.17** is the only UI component library (Navbar, Card, Badge, Alert, Button, DarkThemeToggle, ThemeModeScript).
- Markdown pipeline: `gray-matter` + `remark` + `remark-html`.
- Do not add UI component libraries, CSS frameworks, design systems, icon packs, state/data/date libraries, CMSs, Markdown frameworks, or test tooling. Do not install, upgrade, or remove dependencies without explicit approval.

## 3. Next.js 16 rules

- Read the relevant guide in `node_modules/next/dist/docs/**` before using any framework API; this version differs from older knowledge.
- `params` and `searchParams` are Promises — always `await` them (see `app/blog/[slug]/page.tsx`).
- Prefer the generated global route types (`PageProps<"/blog/[slug]">`, `LayoutProps<"/">`) over hand-written prop types.
- `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`. Async work used during render must sit under `<Suspense>`; follow the existing skeleton pattern in `app/page.tsx` and `app/projects/page.tsx`. `use cache` is available but unused here.
- Route segment configs `dynamic`, `revalidate`, and `fetchCache` error under Cache Components; `runtime = "edge"`, `runtime = "nodejs"`, and `experimental.ppr` are removed. Do not add legacy caching or dynamic-export patterns; use `use cache`/`cacheLife` and `<Suspense>` instead.
- Keep `withFlowbiteReact()` and the Turbopack `@tailwindcss/turbopack` CSS rule in `next.config.ts`.

## 4. Tailwind v4 and Flowbite conventions

- Design tokens and utilities live in `app/globals.css`: `@theme inline` colors (`paper`, `surface`, `ink`, `muted`, `border`, `accent`, `accent-soft`, `signal`), a teal `primary-*` ramp override, `.container-page`, `.section-space`, `.hairline`, `.meta-label`, `.btn`/`.btn-primary`, `@utility bg-dot-grid`, and prose overrides.
- Add new tokens and utilities there with `@theme inline` / `@utility`; never introduce a `tailwind.config.js` or a second token vocabulary.
- Keep `@import "flowbite-react/plugin/tailwindcss"`, `@source "../.flowbite-react/class-list.json"`, and `@custom-variant dark (&:where(.dark, .dark *))` intact.
- `.flowbite-react/init.tsx` and `.flowbite-react/class-list.json` are generated (the plugin runs the Flowbite CLI). Never hand-edit them; configure through `.flowbite-react/config.json` and keep `<ThemeInit />` in the root layout.
- The token migration is complete for public pages: no `bg-white` / `dark:bg-gray-*` styles remain. Shared primitives live in `app/components/` (`SurfaceCard`, `SectionHeading`, `BackLink`, `ProseContent`, `PostList`); reuse them rather than re-declaring token class strings.

## 5. Shared UI and theme contract

- One header (`app/components/header.tsx`), one hero (`app/components/page-hero.tsx`, props `title` + `description`), one footer (`app/components/footer.tsx`), one theme toggle (`DarkThemeToggle` in the header). Do not add duplicates or per-page hero variants.
- Skip link: `app/components/skip-link.tsx` is the first focusable element in the root layout and targets `#main-content`; every route's `<main>` element carries `id="main-content"` and `tabIndex={-1}`. Keep those ids in sync when adding routes.
- Shared presentation primitives: `SurfaceCard` (Flowbite Card shell), `SectionHeading`, `BackLink`, `ProseContent`, and `PostList`. Use them for new work instead of repeating token class strings.
- Dark mode: `.dark` class on `<html>`, persisted in `localStorage["flowbite-theme-mode"]`, bootstrapped by `ThemeModeScript defaultMode="light"` plus an inline script that coerces `auto` to `light`, and consumed through the custom `dark` variant. `suppressHydrationWarning` on `<html>` is intentional. Do not add a second theme mechanism.
- Keep navigation responsive, keyboard accessible, and semantically marked up (`aria-current` on the active link).

## 6. Markdown content contract (blog posts and projects)

- Blog frontmatter: `title` (required, non-empty), `date` (required; quoted `YYYY-MM-DD` or an unquoted YAML date normalized to `YYYY-MM-DD`), optional `description`, `tags[]`, `slug`, `author`.
- Project frontmatter: `title` (required, non-empty), optional `date` (normalized the same way), `slug`, `description`, `category`, `tags[]`, `status`, `featured`, `repoUrl`, `demoUrl`, `coverImage`. A missing or invalid required field throws a file-named error at load.
- Slug resolution: posts use `metadata.slug` → `slugify(title)` → filename (filename only when the slugified title is empty); projects use `metadata.slug` → filename and never slugify the title. Renaming a post title changes its public URL unless `slug` is pinned; avoid renaming posts without a reason.
- Identity: each loader rejects duplicate canonical slugs and a canonical slug equal to another record's filename (`content/blog: …` / `content/projects: …`). A record's own filename still resolves as an alias when it differs from its slug; aliases are not redirected and have no canonical metadata. Cross-collection collisions are allowed; explicit slug format validation is not implemented.
- Ordering: newest `date` first, tie-broken by slug (projects: `featured` first, then date, then title). Posts always have a validated date; project dates are optional and absent dates render nothing. Never substitute "today".
- Rendering (`renderMarkdown` in `lib/content-utils.ts`, shared by posts and projects): `remark()` → `removeDuplicateTitle()` (drops the first heading only when it is an `h1` whose text repeats the post title) → `demoteHeadings()` (turns any remaining `h1` into `h2`; `h2`–`h6` keep their authored depth) → `remark-html` with **no options**, so its default `sanitize: true` applies. Never pass `sanitize: false` and never bypass sanitization.
- The homepage lists every post newest first, with no pagination by design. There is no `/blog` index route and no previous/next navigation on articles. Do not add pagination, filters, an index route, a CMS, or a different Markdown framework.
- Current demo blog: five posts in `content/blog/`. The project page contains five illustrative case studies.

## 7. Demo data and site configuration

- `lib/site.ts` is the single source for the site name, description, canonical URL, and GitHub/LinkedIn links. Do not hardcode those values in components.
- Demo entries live in `lib/certifications.ts`, `lib/leadership.ts`, `lib/publications.ts`, `app/videos/videos.ts`, `content/blog/`, and `content/projects/`. Keep their demo/sample labels intact; never present them as real records.
- Never invent or embellish employers, roles, dates, grades, credentials, awards, verification links/IDs, certificate images, project metrics, video URLs, publication venues, or research outcomes.
- Do not publish personal phone numbers, personal email addresses, referee details, or other private contact information.
- To make the starter personal, replace demo data with confirmed facts and remove the demo labels only when the content is genuinely yours.

## 8. Working tree and Git

- `.gitignore` excludes dependencies, build output, local environment files, caches, OS files, and local editor settings. Keep `package-lock.json` and all source, content, public assets, configuration, documentation, and skills trackable.
- Never commit `.env` files, secrets, or generated build output. Commit a safe `.env.example` instead when environment variables are needed.
- Do not run `git reset --hard`, `git checkout -- .`, `git clean`, or force-push. Do not discard changes you did not author.
- Never deploy, change production configuration, or alter secrets without explicit approval.

## 9. Change protocol and verification

- Inspect the relevant files and `git status` (when the project is under Git) before editing; do not assume structure.
- Prefer the smallest coherent diff; no unrelated refactors, reformatting, or speculative documentation.
- Keep route content in route files and shared presentation in `app/components/`.
- Scripts that exist: `npm run dev`, `npm run build`, `npm start`, `npm run lint`. There is no test suite and no `typecheck` script; use `npx tsc --noEmit --incremental false` (the flag avoids rewriting `tsconfig.tsbuildinfo`). If it fails inside `.next/types/…`, run `npx next typegen` first.
- Compare lint output with the current baseline; do not treat pre-existing warnings as regressions.
- Report actual results as passed / failed / skipped / not run, with the exact command. Never claim a check, build, deployment, or visual verification that did not happen. Browser verification is only possible when a browser is genuinely available.
- Do not run a build unless a build result is genuinely required; avoid unnecessary dev servers, installs, and network calls.

## 10. Known issues

Known issues (do not fix unless asked):

- `app/videos/videos.ts` entries are all `isSample: true` placeholders.
- `app/components/link-button.tsx` is unused.
- `app/layout.tsx` contains an inline `<script>` that triggers a React dev warning ("Encountered a script tag while rendering React component").

## 11. Documentation map

- `README.md`: setup, customization, and deployment.
- `PROJECT.md`: architecture and development overview.
- `AGENTS.md` (this file): project rules — the single source of truth.
- `PORTFOLIO_MAINTENANCE.md`: practical guide for adding content and verifying changes.
- `PROMPTS.md`: reusable task recipes.
- `.agents/skills/*`: optional procedural deep dives (architecture, design system, blog, content, verification).
