---
title: "Example Project: Accessibility Audit Toolkit"
slug: "example-accessibility-audit-toolkit"
date: "2026-03-22"
description: "An illustrative command-line toolkit that organizes manual accessibility checks and produces a review checklist."
category: "Developer tooling"
tags:
  - TypeScript
  - Accessibility
  - CLI
status: "Archived"
featured: false
---

## Demo notice

This is an example project included with the starter. The toolkit is not published, and the checklist is illustrative rather than a certification or compliance claim.

## Overview

The toolkit is a small command-line project for organizing a manual accessibility review. Automated tools can find some issues, but keyboard behavior, focus order, alternative text quality, and reading order still need a person to inspect them.

The example focuses on the review workflow: choose a page set, record observations, and produce a short report.

## Workflow

1. Define the pages or components to review.
2. For each item, work through a consistent checklist.
3. Record the result, the evidence, and the severity.
4. Generate a Markdown report.
5. Re-run the review after fixes.

## Checklist outline

- Page title and language
- Heading order
- Keyboard navigation and focus visibility
- Link and button names
- Form labels and error messages
- Image alternative text
- Color contrast
- Zoom and small-screen behavior
- Motion and animation preferences

The checklist is a prompt for human review, not a substitute for the Web Content Accessibility Guidelines.

## Example report

```text
# Accessibility review — example page

## Keyboard navigation
Status: needs work
Evidence: the filter panel traps focus after the last control.
Severity: high

## Image alternative text
Status: pass
Evidence: decorative images use empty alt text; informative images describe their purpose.
```

## Design decisions

- Findings require evidence, not just a pass/fail label.
- Severity is separate from the final decision.
- The report can be committed alongside the change.
- The tool does not claim compliance with any standard.
- The output is plain Markdown so it can be reviewed in a pull request.

## Validation

The illustrative checks are:

1. The checklist can be completed for a sample page.
2. The report includes every required field.
3. Missing evidence is rejected.
4. The generated Markdown renders correctly.
5. The tool exits with a clear status code.

No audit result, certification, or user count is claimed.

## Limitations

- The project is archived as an example.
- It does not automate browser inspection.
- It does not replace a professional accessibility audit.
- It does not claim WCAG conformance.

## Technology stack

- TypeScript
- Node.js
- Markdown
