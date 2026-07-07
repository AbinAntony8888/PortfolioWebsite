# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server (localhost:3000)
npm run build    # production build
npm run start    # run production build
npm run lint     # next lint (eslint-config-next + typescript-eslint)
```

There is no test suite configured in this repo.

## Architecture

This is a single-page Next.js 15 (App Router) portfolio site — one route (`src/app/page.tsx`) that renders a stack of section components, no routing or data fetching beyond that.

- `src/app/layout.tsx` — root HTML shell; wraps children with Vercel `Analytics`.
- `src/app/page.tsx` → renders `src/components/Portfolio.tsx` (client component, `"use client"`), which composes the whole page in a fixed order: header (photo + name via `next/image`, `SocialLinks`) then `Skills`, `About`, `Experience`, `Cv`.
- Each section (`About.tsx`, `Experience.tsx`, `Skills.tsx`, `SocialLinks.tsx`, `Cv.tsx`) is a self-contained, mostly static component — content (bio text, links, skills list) is hardcoded inline rather than sourced from a CMS or data file. To update portfolio content, edit the relevant component directly.
- `src/components/ui/` holds shadcn/ui primitives (currently just `button.tsx`, `new-york` style, configured via `components.json`). Use the shadcn convention (cva-based variants, `cn()` helper) if adding more primitives here rather than hand-rolling styled components.
- `src/lib/utils.ts` exports `cn()` (clsx + tailwind-merge) — the standard way to compose conditional Tailwind classes throughout the codebase.
- Path alias `@/*` maps to `src/*` (see `tsconfig.json` and `components.json` aliases).
- Styling is Tailwind (`tailwind.config.js`) with CSS variables for the shadcn color tokens (background/foreground/primary/etc. defined in `globals.css`); dark mode is class-based but the site is effectively dark-themed only (`bg-gray-900` shell).
- The CV file downloaded by `Cv.tsx` is a static asset in `public/` (`abinantony it cv resume (2).pdf`) — the filename has spaces and parentheses, so keep the href in sync if it's ever renamed/replaced.
