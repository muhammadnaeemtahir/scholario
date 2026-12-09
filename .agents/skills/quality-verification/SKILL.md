---
name: quality-verification
description: Use after code changes or when debugging build, runtime, accessibility, responsive, SEO, or deployment issues in the portfolio.
---

# Quality verification

## Establish available checks
Inspect package.json and existing scripts. Do not assume commands or install tools just to run checks. Existing scripts are `dev`, `build`, `start`, and `lint`; type checking uses `npx tsc --noEmit --incremental false`, and there is no test suite.

## Verification sequence
1. Inspect `git status` before changes when the project is under Git; preserve unrelated work and untracked files.
2. After changes, inspect `git diff --check` and `git diff --stat` when Git is available.
3. Run `npm run lint`; note pre-existing warnings so they are not mistaken for regressions.
4. Run `npx tsc --noEmit --incremental false`; there is no `typecheck` or `test` script, and the flag avoids rewriting `tsconfig.tsbuildinfo`.
5. Run `npm run build` only for changes that need build verification; it writes generated output to `.next/`, which is ignored by Git. Never stage `.next/`.
6. If a browser is genuinely available, reload affected routes and inspect rendered output and runtime errors; otherwise state that visual verification was not performed.
7. For shared components, spot-check another route that uses them.
8. For UI changes, inspect mobile and desktop widths.
9. After documentation edits, confirm the Next.js-managed block in `AGENTS.md` is unchanged.

## Reporting
- Mark checks passed, failed, skipped, or unavailable.
- Include exact failing command and concise error summary.
- Do not claim browser testing unless the page was actually opened and inspected.
- Do not claim Vercel deployment succeeded unless deployment status was checked.
- Separate pre-existing failures from regressions.

## Safety
Never use destructive Git commands to make checks pass. Ask before deploying, changing production configuration, or altering secrets.
