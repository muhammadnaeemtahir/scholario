# Portfolio task library

Use one task at a time. Rules and invariants live in [`AGENTS.md`](./AGENTS.md); read it first, then load the relevant `.agents/skills/*` deep dive. Keep the first audit read-only. For small localized tasks, do not force a lengthy plan.

Verified project facts: Next.js 16.4.6 App Router, Tailwind CSS v4 configured in `app/globals.css`, Flowbite React 0.12.17, Markdown content in `content/` loaded by `lib/posts.ts` and `lib/projects.ts`, with shared rendering/date/identity utilities in `lib/content-utils.ts`. Scripts are `dev`, `build`, `start`, and `lint`; there is no `typecheck` or `test` script. Type checking is `npx tsc --noEmit --incremental false`.

## 0. Repository audit — READ ONLY

Read `AGENTS.md`, then inspect the skills relevant to this task.

Do not modify files or install packages.

Inspect only enough to identify:

- routes and package scripts;
- shared layout/header and theme implementation;
- existing routes and reusable components;
- Markdown loaders, frontmatter schemas, date handling, and rendering;
- styling conventions and design tokens;
- demo data and its visible labels;
- available checks: `npm run lint`, `npx tsc --noEmit --incremental false`, optional `npm run build`, and whether a browser is available.

Return:

1. concise architecture map with exact paths;
2. what should be reused;
3. gaps against the requested change;
4. risks/unknowns;
5. short implementation sequence.

No code changes. Wait for approval.

## 1. Shared header and page hero — PLAN ONLY

Inspect `app/layout.tsx`, `app/components/header.tsx`, and `app/components/page-hero.tsx`. Both components already exist and are used on every page; propose only additive, minimal changes. The hero accepts `title` and `description` props. Preserve the theme bootstrap in `app/layout.tsx`. Do not edit yet.

## 2. Shared header and page hero — IMPLEMENT

Implement the approved plan. Reuse the existing layout, header, and hero; do not create a second navbar or hero, add dependencies, or redesign unrelated sections. Keep navigation responsive, keyboard accessible, and `aria-current` aware. Do not re-add a `/blog` index route, a Blog navbar link, or a `/contact` route without an explicit request. Run `npm run lint` and the type check, inspect the diff, and report changed files and actual results.

## 3. Homepage post list

Inspect `lib/posts.ts` and `app/page.tsx`. The homepage is the only post listing: it renders **every** post, newest first, with no pagination and no “featured” slice; do not add a limit, pagination, filters, or a separate listing route unless asked. Keep the existing `<Suspense>` + skeleton pattern required by Cache Components. Do not change individual post routes or Markdown rendering. Verify ordering; invalid post dates fail the load, so every published post renders a date.

## 4. Blog article route (`/blog/[slug]`)

Inspect `app/blog/[slug]/page.tsx` and `lib/posts.ts`. Articles are Markdown in `content/blog/`, listed on the homepage and reachable only at `/blog/[slug]`; there is no `/blog` index and no previous/next navigation. Preserve frontmatter, URLs, slugs, and the renderer (`remark` → `removeDuplicateTitle` → `demoteHeadings` → `remark-html` with default sanitization). Shared rendering, date normalization, and the duplicate-identity guard live in `lib/content-utils.ts`; required-metadata errors name the offending file. Do not add an index route or pagination.

## 5. About page

Inspect `app/about/page.tsx`. It contains neutral demo copy with four sections: About This Demo, Research & Technical Interests, Learning, Collaboration & Beyond, and Looking Ahead. Replace the placeholder text only with confirmed facts. Do not invent or inflate claims, and do not publish personal contact details. Keep the page understandable without an AI agent.

## 6. Certifications page

Inspect `app/certifications/page.tsx` and `lib/certifications.ts`. The page splits the array into **Specializations** (`credentialType === "Specialization"`) and **Courses & Certifications** (everything else), newest year first, rendering each card through `SurfaceCard`. Keep the demo disclaimer visible while entries are placeholders. Do not invent certificate IDs, verification links, issue dates, or images; ask for missing URLs or assets.

## 7. Videos page

Inspect `app/videos/page.tsx` and `app/videos/videos.ts`. The data model is `Video = { id, title, description, category, channel, featured?, isSample }`. The featured entry renders a `youtube-nocookie` iframe; gallery entries render thumbnail images plus an external watch link. All current entries are `isSample: true` placeholders with distinct ids; keep ids unique and keep the sample label visible. Do not add a video dependency.

## 8. Cross-page visual review — REPORT FIRST

Review `/`, `/about`, `/certifications`, `/leadership`, `/videos`, `/projects`, `/publications`, and one blog post. Check the shared navbar/hero, typography, content width, spacing, cards, dark theme, responsiveness, focus, and contrast. Reference exact route/file paths. Public pages use the `paper`/`ink` token vocabulary; flag leftover gray/white styling instead of reworking it. Report inconsistencies; do not change anything until approved.

## 9. Final quality gate

Inspect `git status` and the diff when the project is under Git. Run `npm run lint` and `npx tsc --noEmit --incremental false` (run `npx next typegen` first if it fails inside `.next/types/…`); run `npm run build` only if a build result is genuinely needed. Never stage generated output. Verify the Next-managed block in `AGENTS.md` is unchanged. If a browser is available, inspect the changed routes; otherwise say so. Do not install tools or deploy. Report passed/failed/skipped accurately and separate pre-existing warnings from regressions.
