---
title: "Example Project: Accessible Course Catalog"
slug: "example-accessible-course-catalog"
date: "2026-01-20"
description: "An illustrative Next.js course catalog demonstrating searchable listings, accessible filters, and responsive course cards."
category: "Web application"
tags:
  - Next.js
  - TypeScript
  - Accessibility
status: "Completed"
featured: true
repoUrl: "https://example.com/example-repository"
demoUrl: "https://example.com/example-demo"
---

## Demo notice

This is an example project included with the starter. The repository and demo links are placeholders, and the project has not been deployed. It exists to demonstrate the project listing and detail-page layout.

## Overview

The course catalog is a small web application for browsing a set of academic courses. It focuses on three things: finding a course quickly, keeping filter controls usable with a keyboard, and presenting course metadata consistently on small screens.

The example is intentionally scoped. It does not include authentication, enrollment, payments, or an administrative interface.

## Approach

The interface is built from a small set of reusable components:

- a search field with a visible label;
- filter controls grouped by topic and level;
- course cards with a title, short description, and tags;
- an empty state that explains how to clear the filters;
- a detail view with the full description and a back link.

Filtering happens on the client for the demo dataset. A production version with a larger catalog would move search to the server and add pagination.

## Accessibility decisions

- Every control has a visible label and an accessible name.
- Filter state is announced through a short status message.
- Focus moves to the results heading after a filter change.
- Cards use headings in a logical order.
- Color is never the only indicator of a selected filter.
- The layout remains usable at 320 px width.

## Validation

The illustrative checklist for a project like this includes:

1. Search and filter results are correct for a small fixture dataset.
2. Every interactive element is reachable by keyboard.
3. The page has no horizontal overflow at mobile widths.
4. The detail route returns the expected course or a not-found page.
5. The production build completes.

No performance, user, or deployment results are claimed for this example.

## Limitations

- The dataset is static and small.
- There is no authentication or persistence.
- The placeholder links do not point to a deployed application.
- Search ranking and analytics are out of scope.

## Technology stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Flowbite React

## Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit --incremental false
```
