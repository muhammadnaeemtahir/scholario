# Scholario — Academic Portfolio Starter

Scholario is a reusable Next.js starter for an academic and technical portfolio. It provides a Markdown blog, project case studies, and configurable pages for certifications, leadership, publications, videos, and an about section.

The starter ships with neutral demonstration content only. No real CV, employment history, credentials, publications, or personal contact details are included.

## Live Preview

Check out the deployed Scholario portfolio template:

🌐 **[View Live Demo](https://scholario-portfolio.vercel.app/)**

## Features

- Markdown blog with validated frontmatter, slug handling, and newest-first listing
- Markdown project case studies with categories, tags, statuses, and optional links
- Certifications, leadership, publications, and video example pages
- Responsive academic layout with light and dark themes
- Shared header, hero, footer, cards, and prose components
- Metadata, sitemap, and robots routes driven by one site configuration
- Demo content explicitly labeled so it cannot be mistaken for real records

## Tech stack

- Next.js 16 App Router with React 19
- TypeScript
- Tailwind CSS 4 with design tokens in `app/globals.css`
- Flowbite React for navigation, cards, badges, alerts, and theme controls
- Markdown via `gray-matter`, `remark`, and `remark-html`

## Prerequisites

- Node.js 20.9 or newer
- npm
- No global CLI tools are required beyond the project packages

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The Flowbite plugin regenerates `.flowbite-react/init.tsx` and `.flowbite-react/class-list.json` during development and production builds. `init.tsx` and `config.json` are committed because the layout and plugin use them; the generated class list, the local pid file, and Flowbite's generated local ignore file are ignored by Git.

## Customize site configuration

Edit `lib/site.ts` to set:

- the site name and title;
- the site description;
- the canonical URL used by metadata, the sitemap, and robots;
- the GitHub and LinkedIn links.

Replace the placeholder canonical URL and, if needed, the example profile links before deployment. `app/layout.tsx`, `app/page.tsx`, `app/sitemap.ts`, and `app/robots.ts` read from this file, so the values are not duplicated across components.

Other content locations:

| Content | File or directory |
| --- | --- |
| About page | `app/about/page.tsx` |
| Certifications | `lib/certifications.ts` |
| Leadership and engagement | `lib/leadership.ts` |
| Publications | `lib/publications.ts` |
| Videos | `app/videos/videos.ts` |
| Design tokens | `app/globals.css` |

## Demo content

The starter includes **five demonstration blog posts** and **five example projects**. They are included to show the supported Markdown, metadata, listing, and detail-page features. They are not records of real work and are intended to be replaced or deleted.

Demo blog posts:

- `content/blog/reading-research-papers.md`
- `content/blog/reproducible-development-environments.md`
- `content/blog/threat-modeling-small-web-apps.md`
- `content/blog/testing-content-driven-websites.md`
- `content/blog/presenting-data-without-misleading.md`

Example projects:

- `content/projects/example-accessible-course-catalog.md`
- `content/projects/example-phishing-triage-dashboard.md`
- `content/projects/example-course-recommendation-prototype.md`
- `content/projects/example-reproducible-analysis-template.md`
- `content/projects/example-accessibility-audit-toolkit.md`

The certifications, leadership, publications, and video entries are also illustrative examples. Replace them with confirmed facts, or remove the entries you do not need.

## Add a blog post

Create a Markdown file in `content/blog/`. The filename is the fallback slug.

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

- `title` and `date` are required.
- Use a quoted `YYYY-MM-DD` date.
- `description`, `tags`, `slug`, and `author` are optional.
- Posts are listed newest first on the homepage.
- Keep the `slug` stable if you care about existing links.

The body is standard Markdown. Headings, lists, links, blockquotes, tables, and fenced code blocks are supported. A leading `h1` that repeats the title is removed automatically.

## Add a project

Create a Markdown file in `content/projects/`. The filename is the default slug.

```yaml
---
title: "Project title"
slug: "optional-explicit-slug"
date: "2026-01-15"
description: "A short summary for the card and detail page."
category: "Example category"
tags:
  - TypeScript
  - Next.js
status: "Completed"
featured: true
---
```

- `title` is required.
- `status` is one of `Completed`, `In progress`, or `Archived`.
- `featured: true` moves a project ahead of non-featured entries.
- `repoUrl` and `demoUrl` are optional; use real destinations only.
- Projects are ordered featured first, then newest date, then title.

## Build and deploy

```bash
npm run lint
npx tsc --noEmit --incremental false
npm run build
npm start
```

The project is compatible with Vercel zero-config deployment. Before deploying:

1. Set the canonical URL in `lib/site.ts`.
2. Replace the demo content you do not want to publish.
3. Confirm the metadata title and description.
4. Run the checks above.

## Documentation

- [CONTRIBUTING.md](./CONTRIBUTING.md) — how to set up, make a change, and open a pull request
- [PROJECT.md](./PROJECT.md) — architecture and content model
- [AGENTS.md](./AGENTS.md) — contributor and coding-agent rules
- [PORTFOLIO_MAINTENANCE.md](./PORTFOLIO_MAINTENANCE.md) — content-maintenance guide
- [PROMPTS.md](./PROMPTS.md) — reusable task recipes
- [`.agents/skills/`](./.agents/skills/) — optional procedural guides
