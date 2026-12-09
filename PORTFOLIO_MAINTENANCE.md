# Portfolio Maintenance Guide

Practical guide for customizing and maintaining the starter: adding content, keeping demo data clearly labeled, and verifying changes.

## Companion documents

| File | Role |
| --- | --- |
| `README.md` | Setup, customization, and deployment overview |
| `PROJECT.md` | Architecture and development overview |
| `AGENTS.md` | Binding project and verification rules |
| `PROMPTS.md` | Reusable task recipes |
| `.agents/skills/*` | Optional procedural deep dives |

## 1. Project overview

### Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, Turbopack dev, Cache Components enabled |
| UI runtime | React 19, server components by default |
| Language | Strict TypeScript (`@/*` → `./*`) |
| Styling | Tailwind CSS 4, CSS-first, plus Flowbite React |
| Content | Markdown via `gray-matter` + `remark` + `remark-html` |

### Important paths

| Path | Purpose |
| --- | --- |
| `app/layout.tsx` | Root layout, metadata, theme bootstrap |
| `app/components/` | Shared header, hero, footer, cards, prose, skeletons |
| `content/blog/` | Markdown blog posts |
| `content/projects/` | Markdown project case studies |
| `lib/site.ts` | Site name, description, canonical URL, profile links |
| `lib/posts.ts` | Blog loader, validation, ordering |
| `lib/projects.ts` | Project loader, validation, ordering |
| `lib/content-utils.ts` | Shared Markdown rendering, dates, identity checks |
| `lib/certifications.ts` | Certification demo data |
| `lib/leadership.ts` | Leadership demo data |
| `lib/publications.ts` | Publication demo data |
| `app/videos/videos.ts` | Video demo data |
| `app/globals.css` | Design tokens, utilities, prose styles |

### Routes

- `/` — hero plus every post, newest first; this is the blog listing
- `/about`
- `/certifications`
- `/leadership`
- `/publications`
- `/videos`
- `/projects`
- `/projects/[slug]`
- `/blog/[slug]`

There is no `/blog` index route and no `/contact` route.

## 2. Adding a blog post

Create a Markdown file in `content/blog/`. The filename is the fallback slug.

### Frontmatter

```yaml
---
title: "Your post title"
date: "2026-01-15"
description: "One or two sentences for the listing and metadata."
tags:
  - Example tag
slug: "optional-explicit-slug"
author: "Optional author name"
---
```

- `title` is required and non-empty.
- `date` is required; use a quoted `YYYY-MM-DD` value or a YAML date. The loader normalizes it to `YYYY-MM-DD`.
- `description`, `tags`, `slug`, and `author` are optional.
- A missing or invalid required field throws an error naming the file.

### Slugs and URLs

Post slugs resolve in this order:

1. `slug` from frontmatter
2. slugified title
3. filename, only when the slugified title is empty

Renaming a title changes the public URL unless `slug` is pinned. Keep a pinned `slug` when you care about existing links.

### Ordering

Posts are listed newest date first, then by slug. The homepage renders every post; there is no pagination. Do not substitute the current date for a missing date.

### Rendering

`renderMarkdown` in `lib/content-utils.ts`:

1. Runs `remark()`.
2. Drops the first heading only when it is an `h1` that repeats the post title.
3. Demotes any remaining `h1` to `h2`.
4. Runs `remark-html` with no options, so its default `sanitize: true` applies.

Do not disable sanitization. The blog is Markdown-only; there is no MDX support.

### Steps

1. Add the Markdown file.
2. Add valid frontmatter.
3. Run the app and open `/blog/<slug>`.
4. Confirm the post appears on `/` in the correct order.
5. Run the checks in section 7.

## 3. Adding a project

Create a Markdown file in `content/projects/`. The filename is the default slug.

### Frontmatter

```yaml
---
title: "Project title"
slug: "optional-explicit-slug"
date: "2026-01-15"
description: "A short summary for the card and metadata."
category: "Example category"
tags:
  - TypeScript
  - Next.js
status: "Completed"
featured: true
repoUrl: "https://example.com/repository"
demoUrl: "https://example.com/demo"
coverImage: "/optional-cover.png"
---
```

- `title` is required and non-empty.
- `status` is one of `Completed`, `In progress`, or `Archived`; other values are ignored.
- `featured: true` moves the project ahead of non-featured entries.
- `repoUrl`, `demoUrl`, and `coverImage` are optional. Use them only for real destinations or assets.

### Ordering

Projects are ordered featured first, then newest date, then title. A missing date is allowed and renders nothing.

### Steps

1. Add the Markdown file and frontmatter.
2. Write the case study in the body.
3. Open `/projects` and the detail route.
4. Confirm the card metadata and links.
5. Run the checks in section 7.

## 4. Updating demo data

All structured entries currently ship as neutral examples. Keep them labeled until replaced with confirmed facts.

### Certifications

Edit `lib/certifications.ts`.

- The array is sorted in place by `year`, newest first.
- `credentialType` controls the page split: `Specialization` appears under Specializations; the other values appear under Courses & Certifications.
- Add `verificationUrl` or `thumbnail` only when you have a genuine link or asset.

### Leadership and engagement

Edit `lib/leadership.ts`.

- Each entry belongs to one of the three `leadershipSections`.
- `sortYear` controls ordering; `date` is display text.
- Sections with no entries are omitted.
- Add `verificationUrl` only for a real verification page.

### Publications

Edit `lib/publications.ts`.

- Set `isSample: false` only when the entry is real.
- While `isSample` is true, the page renders the “Dummy Example — Not a Real Publication” label.
- Add authors, venue, date, and links only when they are factual.

### Videos

Edit `app/videos/videos.ts`.

- The first entry with `featured: true` is embedded; the rest render as cards.
- `isSample: true` adds a visible Sample badge and shows the page disclaimer.
- The watch, embed, and thumbnail URLs are derived from the YouTube `id`, so do not add a separate URL field.

## 5. Site configuration and about page

Edit `lib/site.ts` to set:

- site name and title
- description
- canonical URL
- GitHub and LinkedIn links

`app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, and the homepage read from this file. Do not hardcode the same values in individual components.

Edit `app/about/page.tsx` to replace the demo copy with your own introduction, interests, collaboration experience, and goals. Keep claims specific and verifiable.

## 6. Design and development conventions

### Tailwind and Flowbite

- Tokens and utilities live in `app/globals.css`; there is no `tailwind.config` file.
- Use `@theme inline` and `@utility` for new tokens or utilities.
- Keep the Flowbite import, class-list source, and dark custom variant intact.
- Do not hand-edit `.flowbite-react/init.tsx` or `.flowbite-react/class-list.json`; they are generated.

### Theme

- `.dark` is applied to `<html>`.
- The choice is stored in `localStorage["flowbite-theme-mode"]`.
- `ThemeModeScript` and `ThemeInit` bootstrap the theme in the root layout.
- Keep a single `DarkThemeToggle` in the header.

### Shared components

Reuse `SurfaceCard`, `SectionHeading`, `BackLink`, `ProseContent`, and `PostList` rather than repeating token classes. Keep one shared header, hero, footer, skip link, and theme toggle.

### Accessibility and responsiveness

- Keep semantic heading order, visible focus, descriptive link text, and accessible controls.
- Check mobile, tablet, and desktop widths.
- Prevent horizontal overflow.
- Respect reduced-motion preferences when animations exist.

## 7. Verification

Run the checks that fit the change:

```bash
npm run lint
npx tsc --noEmit --incremental false
```

Run `npm run build` only when a production build result is genuinely needed.

If the type check fails inside `.next/types/…`, run `npx next typegen` first.

When a browser is available, inspect the affected routes, including one mobile and one desktop width. Do not claim visual verification that did not happen.

Report checks as passed, failed, skipped, or not run, and include the exact command.

## 8. Deployment

The project is compatible with Vercel zero-config deployment. Before deploying:

1. Set the canonical URL in `lib/site.ts`.
2. Confirm the metadata title and description.
3. Confirm demo labels are still present on any content you have not replaced.
4. Run lint and the type check.

Do not deploy or change production configuration without explicit approval.

## 9. Content integrity

- Replace demo entries only with confirmed facts.
- Do not invent employers, roles, dates, grades, credentials, awards, verification links/IDs, certificate images, project metrics, video URLs, or publication details.
- Keep certificates, courses, badges, scholarships, and awards distinct.
- Do not publish personal phone numbers, personal email addresses, referee details, or private contact information.
- If a fact is missing, leave a clear placeholder or ask rather than guessing.
