# Project overview

Scholario is a reusable Next.js starter for an academic and technical portfolio. It is designed to be understood and used without a coding agent: the site is ordinary Next.js, the content is Markdown, and the structured data lives in TypeScript files.

All current personal, credential, publication, and project content is neutral demonstration data. No real CV or personal profile is included.

## Stack

- Next.js 16 App Router (`app/`), React 19, strict TypeScript, Turbopack
- Tailwind CSS 4, CSS-first tokens in `app/globals.css`
- Flowbite React for the navbar, cards, badges, alerts, and theme toggle
- `gray-matter` + `remark` + `remark-html` for Markdown

## Structure

| Path | Purpose |
| --- | --- |
| `app/` | Routes, layout, error boundaries, metadata routes |
| `app/components/` | Shared header, hero, footer, cards, skeleton, and prose primitives |
| `content/blog/` | Markdown blog posts |
| `content/projects/` | Markdown project case studies |
| `lib/site.ts` | Site name, description, canonical URL, and profile links |
| `lib/posts.ts` | Blog loader and ordering |
| `lib/projects.ts` | Project loader and ordering |
| `lib/content-utils.ts` | Shared Markdown rendering, date normalization, and identity validation |
| `lib/certifications.ts` | Certification demo data |
| `lib/leadership.ts` | Leadership and engagement demo data |
| `lib/publications.ts` | Publication demo data |
| `app/videos/videos.ts` | Video demo data |

## Routes

- `/` — hero plus every post, newest first; the homepage is the blog listing
- `/about`
- `/certifications`
- `/leadership`
- `/publications`
- `/videos`
- `/projects`
- `/projects/[slug]`
- `/blog/[slug]`

There is no `/blog` index route and no `/contact` route.

## Shared presentation

The layout provides one header, one page hero, one footer, one skip link, and one Flowbite theme toggle. Reuse the existing primitives (`SurfaceCard`, `SectionHeading`, `BackLink`, `ProseContent`, `PostList`) instead of repeating token classes.

Design tokens and utilities are defined in `app/globals.css` with Tailwind v4's CSS-first API. There is no `tailwind.config` file, and the project must not add a second token vocabulary or UI framework.

## Content model

- Blog frontmatter: required `title` and `date`, plus optional `description`, `tags`, `slug`, and `author`.
- Project frontmatter: required `title`, plus optional `date`, `slug`, `description`, `category`, `tags`, `status`, `featured`, `repoUrl`, `demoUrl`, and `coverImage`.
- Posts are ordered newest first; projects are ordered featured first, then newest first.
- Markdown rendering strips a duplicate leading `h1`, demotes remaining `h1` headings to `h2`, and uses `remark-html` with its default sanitization.

## Commands

```bash
npm run dev
npm run build
npm start
npm run lint
npx tsc --noEmit --incremental false
```

There is no test suite or separate typecheck script. If the type check fails inside `.next/types/…`, run `npx next typegen` first.

## Content policy

- Keep demo entries clearly labeled as examples.
- Do not invent real-looking qualifications, publications, employers, awards, or metrics.
- Do not publish personal contact details, referee information, or verification links that were not supplied.
- Replace demo data only with confirmed facts.

## Documentation

- `README.md` — setup and customization
- `AGENTS.md` — contributor and coding-agent rules
- `PORTFOLIO_MAINTENANCE.md` — content-maintenance guide
- `PROMPTS.md` — reusable task recipes
- `.agents/skills/` — optional procedural guides
