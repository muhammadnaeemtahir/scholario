---
name: design-system
description: Use when implementing or adjusting the shared navbar, page hero, dark theme, typography, spacing, responsive layouts, or visual consistency.
---

# Portfolio design system

## Principles
- Professional, restrained, academic, and technical.
- Preserve the existing visual identity and dark theme; inspect tokens/styles before changing them.
- Maintain consistent typography, spacing, content widths, borders, radii, and interaction states.
- Prioritize readability and content hierarchy over decoration.
- Avoid excessive gradients, animation, glassmorphism, oversized effects, and clutter.

## Tokens and theme (current)

- Design tokens live in `app/globals.css` (Tailwind v4, CSS-first; there is no `tailwind.config`): `paper`, `surface`, `ink`, `muted`, `border`, `accent`, `accent-soft`, `signal`, a teal `primary-*` ramp override, plus `.container-page`, `.section-space`, `.hairline`, `.meta-label`, `.btn`/`.btn-primary`, `@utility bg-dot-grid`, and prose overrides.
- Extend those tokens with `@theme inline` / `@utility`; do not add a second palette or a config file.
- The token migration is complete for public pages: no `bg-white` or `dark:bg-gray-*` styles remain. Keep one vocabulary and extend the existing tokens instead of adding defaults or a second palette.
- Generated Flowbite files (`.flowbite-react/init.tsx`, `.flowbite-react/class-list.json`) must not be edited; keep `@source "../.flowbite-react/class-list.json"`, the `dark` custom variant, and `<ThemeInit />` intact.
- Theme contract: `.dark` on `<html>`, `flowbite-theme-mode` in `localStorage`, `ThemeModeScript defaultMode="light"` plus `ThemeInit` in `app/layout.tsx`, and a single `DarkThemeToggle`.

## Shared header
- One shared header across routes.
- Consistent navigation labels and destinations.
- Clear active-route indication.
- Keyboard access, visible focus, semantic navigation, and usable mobile behavior.
- The header already provides the only `DarkThemeToggle`; do not add a second toggle or theme mechanism.

## Shared page hero
- One reusable component with configurable title and description.
- Consistent layout, typography, spacing, and responsive behavior.
- Optional eyebrow text only if useful and consistently supported.
- Do not create per-page hero variants without a concrete requirement.

## Responsive/accessibility
- Check mobile, tablet, and desktop widths.
- Prevent horizontal overflow.
- Use semantic heading order, sufficient contrast, descriptive link text, and accessible controls.
- Respect reduced-motion preferences if animations exist.

## Workflow
Inspect first and make the smallest change. For a visual redesign, report the proposed changes before editing unrelated sections. Use a browser only when one is genuinely available, and never claim visual verification if only source was inspected.
