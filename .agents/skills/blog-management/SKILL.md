---
name: blog-management
description: Use when modifying Markdown blog loading, frontmatter, post listing, sorting, individual post rendering, metadata, or blog UI.
---

# Markdown blog management

## Preserve first
The existing Markdown blog works. Inspect its loader, frontmatter schema, renderer, route files, and static generation behavior before editing. Do not replace it with a CMS or another Markdown framework.

Current contract (`lib/posts.ts`, with shared utilities in `lib/content-utils.ts`):
- Frontmatter: `title` (required, non-empty), `date` (required; quoted `YYYY-MM-DD` or a YAML `Date` normalized to its UTC day), optional `description`, `tags[]`, `slug`, `author`. A missing or invalid required field throws a file-named error at load.
- Slug: `metadata.slug` → `slugify(title)` → filename (filename only when the slugified title is empty); renaming a title changes the public URL unless `slug` is pinned.
- Identity: duplicate canonical slugs, and a canonical slug matching another post's filename, fail the load with a `content/blog: …` error naming both files. A filename that differs from its post's slug still resolves as an alias, with no redirect and no canonical metadata.
- Ordering: newest date first, tie-broken by slug. Post dates are validated, so a published post always renders one.
- Rendering (`renderMarkdown` in `lib/content-utils.ts`): `remark()` → `removeDuplicateTitle()` (drops the first heading only when it is an `h1` repeating the post title) → `demoteHeadings()` (turns any remaining `h1` into `h2`; `h2`–`h6` keep their authored depth) → `remark-html` with no options, so its default `sanitize: true` applies. Never pass `sanitize: false`.

## Listing and navigation requirements
- The homepage `/` is the only post listing: every post, newest first (no limit, no pagination).
- There is no `/blog` index route, and the navbar has no Blog link. Do not add either without an explicit decision.
- Individual articles are served at `/blog/[slug]`, with no previous/next navigation.
- Sort on the existing `date` frontmatter field (`YYYY-MM-DD`); do not introduce another date field.
- Preserve slug generation and individual post URLs.
- Current demo content: five posts in `content/blog/`, covering research reading, reproducible environments, threat modeling, content-site testing, and data communication. Replace them with your own writing or delete them.

## Rendering and safety
- Preserve the Markdown-only pipeline; there is no MDX support.
- Do not introduce unsafe raw HTML rendering.
- Avoid reading or rewriting every post when only loader/listing code needs changing.

## Verification
- Verify newest-first ordering.
- Verify all posts appear and pagination controls are absent.
- Open at least one individual post and verify rendering.
- Check empty-state behavior if supported.
- Run `npm run lint` and `npx tsc --noEmit --incremental false`; run `npm run build` only if needed (it dirties `.next/`, which is gitignored but partly tracked).
- Confirm the article detail page still renders the title as `<h1>`, the date as `<time>`, the description, the optional author line, the tags, and the sanitized prose, with a `BackLink` reading "← Back to home" that points at `/`.
