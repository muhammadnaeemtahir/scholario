---
name: portfolio-content
description: Use when drafting, organizing, editing, or displaying biography, research, credential, award, or other profile content in the portfolio starter.
---

# Portfolio content and factual integrity

## Demo content first

The starter ships neutral demonstration entries so every page can be reviewed without publishing a real CV. Keep the visible demo labels until an entry is replaced with confirmed facts.

## Source of truth

Use only information supplied by the site owner, plus explicit corrections and approvals. Never invent or embellish facts. Leave uncertain claims as clear placeholders or ask a focused question.

## Data locations

- About page copy: `app/about/page.tsx`
- Blog posts: `content/blog/`
- Project case studies: `content/projects/`
- Certifications: `lib/certifications.ts`
- Leadership and engagement: `lib/leadership.ts`
- Publications: `lib/publications.ts`
- Videos: `app/videos/videos.ts`

## Integrity rules

- Do not invent employers, roles, dates, grades, credentials, awards, verification URLs or IDs, certificate images, project metrics, video URLs, publication venues, authors, or research outcomes.
- Keep certificates, courses, badges, scholarships, and awards distinct; do not describe every course as a professional certification.
- Do not publish personal phone numbers, personal email addresses, referee details, or other private contact information.
- Do not create placeholder verification links or images that look real.
- When an entry is still a demonstration, keep its `isSample` flag, “Example” title, or page-level demo disclaimer intact.

## Presentation rules

- Prefer concise, specific writing over inflated marketing language.
- State what a role, project, or award actually involved when that information is confirmed.
- Keep the About page readable and honest about what is being demonstrated.
- Separate confirmed facts from examples so a reader cannot confuse the two.

## Verification

- Search for personal names, URLs, and CV-derived details before publishing.
- Confirm every demo entry is visibly labeled.
- Confirm links resolve to real destinations or are absent.
- Report any uncertain personal information for the owner's approval rather than guessing.
