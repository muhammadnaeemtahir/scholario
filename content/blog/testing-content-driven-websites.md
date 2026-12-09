---
title: "Testing Content-Driven Websites Without a Test Framework"
slug: "testing-content-driven-websites"
date: "2026-03-05"
description: "How to validate Markdown content, catch broken routes, and review rendering without adding a test framework to a small Next.js site."
tags:
  - Testing
  - Next.js
  - Markdown
---

# Testing Content-Driven Websites Without a Test Framework

A content-driven site has two kinds of failure that are easy to miss: invalid content and broken routes. A full test framework is not always necessary. For a small project, a few targeted checks can catch most problems.

This walkthrough assumes a Next.js App Router site that reads Markdown files at build time.

## Separate content validation from UI checks

Content validation asks whether the source files are well formed. UI checks ask whether the rendered pages are reachable and display the expected information.

Keep the checks separate:

- **Content**: required frontmatter, valid dates, unique slugs, parseable Markdown.
- **Routes**: the homepage, listing pages, and one dynamic detail page return successfully.
- **Rendering**: headings, metadata, links, and code blocks appear as expected.
- **Manual review**: layout, contrast, responsiveness, and keyboard behavior.

## Validate frontmatter at build time

If a missing title silently produces an empty card, the problem is discovered late. Make required fields fail loudly:

```ts
type PostMetadata = {
  title: string;
  date: string;
  slug: string;
};

function assertPost(metadata: Partial<PostMetadata>) {
  if (!metadata.title?.trim()) {
    throw new Error("Post is missing a title");
  }

  if (!metadata.date) {
    throw new Error("Post is missing a date");
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(metadata.date)) {
    throw new Error(`Invalid date: ${metadata.date}`);
  }
}
```

The exact implementation can vary. The important property is that invalid content stops the build instead of rendering a broken page.

## Check slugs and dates

Two posts with the same slug can silently overwrite each other in a route map. Validate uniqueness before generating static params:

```ts
const slugs = posts.map((post) => post.slug);
const uniqueSlugs = new Set(slugs);

if (uniqueSlugs.size !== slugs.length) {
  throw new Error("Duplicate post slug detected");
}
```

Dates deserve the same treatment. Use one format, validate it, and sort explicitly rather than relying on the order in which files happen to be read.

## Smoke-test the routes

A route smoke test does not need a browser. While the development server is running, request the main routes and fail on a non-2xx response:

```bash
for path in / /about /projects /blog/example-post; do
  status=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:3000$path")
  printf "%-30s %s\n" "$path" "$status"

  if [ "$status" -lt 200 ] || [ "$status" -ge 300 ]; then
    exit 1
  fi
done
```

Use one real dynamic route for each content collection. A listing page can pass while a detail page is broken.

## Review the rendered output

A successful response does not prove the page is correct. Check a sample page for:

- the expected `<h1>`;
- the publication date in a `<time>` element;
- the description and tags;
- working links;
- code blocks that preserve formatting;
- no duplicate title when the Markdown body repeats the metadata title.

For a small site, reviewing one page from each collection is usually enough to catch template-level mistakes.

## Add a manual checklist

Some checks are better done by a person:

- [ ] The page is readable at mobile and desktop widths.
- [ ] Keyboard focus is visible.
- [ ] Links have descriptive text.
- [ ] Images have appropriate alternative text.
- [ ] Color contrast is sufficient in light and dark themes.
- [ ] Long titles and tags do not overflow their containers.

## What this does not replace

A smoke check does not prove that the content is accurate, that a layout is accessible, or that every interaction works. It is a safety net for structural failures, not a substitute for review.

For larger projects, a proper test suite and automated accessibility checks become worthwhile. For a small starter, a few deterministic checks plus a careful manual pass are a reasonable trade-off.

## Further reading

- [Next.js App Router documentation](https://nextjs.org/docs/app)
- [Markdown Guide](https://www.markdownguide.org/)
- [W3C Web Accessibility Initiative](https://www.w3.org/WAI/)
