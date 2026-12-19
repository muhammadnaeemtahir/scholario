# Contributing to Scholario

Thanks for your interest in contributing to Scholario, an open-source academic
portfolio starter built with Next.js and Flowbite React.

This guide covers the basic workflow. For the full project conventions, read
[AGENTS.md](./AGENTS.md) before you start — it is the single source of truth
for how this project is built. [PROJECT.md](./PROJECT.md) gives a shorter
overview of the architecture and content model.

## Before you start

- For a bug fix or a small documentation improvement, you can open a pull
  request directly.
- For a new feature or a larger change, please open an issue first so the
  approach can be agreed before you spend time on it.
- Keep each pull request focused on one change. Small, clear diffs are much
  easier to review and merge.

## Local setup

You need:

- Node.js 20.9 or newer
- npm
- Git

Fork the repository on GitHub, then clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/scholario.git
cd scholario
git remote add upstream https://github.com/muhammadnaeemtahir/scholario.git
npm install
npm run dev
```

Open <http://localhost:3000> to see the site. No global CLI tools are required
beyond the project packages.

To update your fork later:

```bash
git checkout main
git pull upstream main
git push origin main
```

## Making a change

Create a branch from `main` with a short, descriptive name:

```bash
git checkout -b docs/improve-readme
# or: fix/blog-date-order, feat/rss-feed
```

A few project rules to keep in mind (see [AGENTS.md](./AGENTS.md) for the
complete list):

- The stack is locked: Next.js 16 (App Router), React 19, strict TypeScript,
  Tailwind CSS 4, and Flowbite React as the only UI component library.
- Do not add UI libraries, CSS frameworks, icon packs, CMSs, Markdown
  frameworks, or test tooling, and do not install, upgrade, or remove
  dependencies without approval in an issue first.
- Some things are excluded by design: there is no `/blog` index route, no
  `/contact` route, and no pagination or filters on the homepage.
- Reuse the shared components in `app/components/` instead of duplicating
  markup or style strings.
- Site name, description, canonical URL, and profile links live in one place:
  `lib/site.ts`. Do not hardcode them in components.
- The demo blog posts, projects, certifications, leadership, publications,
  and videos are examples. Keep their demo/sample labels intact, and never
  invent real-looking employers, credentials, publications, or metrics.
- Never commit `.env` files, secrets, personal contact details, or generated
  build output.

## Checks

Before opening a pull request, run the project checks:

```bash
npm run lint
npx tsc --noEmit --incremental false
npm run build
```

There is no test suite and no separate `typecheck` script. If the type check
fails inside `.next/types/…`, run `npx next typegen` first and try again.

If a check fails on code you did not touch, mention that in your pull request
instead of fixing unrelated code in the same change.

## Commit messages

Write short, clear commit messages that say what changed. A simple prefix
helps reviewers scan the history:

```text
docs: add contributing guide
fix: correct blog post ordering
feat: add RSS feed for blog posts
```

## Opening a pull request

Push your branch to your fork and open a pull request against the `main`
branch of `muhammadnaeemtahir/scholario`:

```bash
git push -u origin docs/improve-readme
```

In the pull request description, please include:

- **What** changed and **why**
- A link to the related issue, if there is one
- The checks you ran and their results (`npm run lint`,
  `npx tsc --noEmit --incremental false`, `npm run build`)
- Screenshots for visible UI changes, in both light and dark themes if the
  change affects appearance

## Reporting bugs and suggesting features

Open an issue and include:

- For bugs: what you expected, what actually happened, steps to reproduce,
  and your Node.js version and operating system
- For features: the problem it solves, who it helps, and how it fits an
  academic portfolio starter

## License

Scholario is released under the [MIT License](./LICENSE). By contributing,
you agree that your contribution will be licensed under the same terms.
