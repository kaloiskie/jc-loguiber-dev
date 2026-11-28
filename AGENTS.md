# Project Rules

## Architecture

Feature-modular structure under `src/features/`. Each feature is self-contained with its own component, data, and barrel export.

```
src/
  components/ui/     button, navigation-menu, popover primitives
  features/          cv, experience, flows, github, hero, home, layout,
                     navigation, projects, skills (feature/data/component/index)
  pages/             Route pages (Services, About, Experience, Projects,
                     Flows, Contact, NotFound)
  lib/utils.ts       cn() className merge helper
  shared/            types, navigation, PageMeta, SmoothScroll, ScrollReveals
  App.tsx            Routes
  main.tsx           Entry point (StrictMode + HelmetProvider)
server/              Express server: static dist, /api/github, route metadata, real 404s
```

Server rules: unknown paths return a 404 document (`isKnownPath` in `server/services/project-metadata.mjs`; add new routes there and to `public/sitemap.xml`). `/api/github/flows` publishes diagrams from public repositories only.

### Feature Pattern

```
src/features/<name>/
├── <Name>.tsx        # React component (named export)
├── <name>.data.ts    # Static data/content (optional)
└── index.ts          # Barrel re-export: `export { Name } from './Name'`
```

### Path Alias

`@/` maps to `src/`, configured in both `tsconfig.app.json` and `vite.config.ts`. Use `@/features/hero` for imports.

## Code Conventions

- All new features follow the `feature/data/component/index` pattern
- Data types shared across features go in `src/shared/types.ts`
- Imports use barrel exports: `import { Hero } from '@/features/hero'`
- No single file should exceed ~200 lines; split into smaller relational files
- Components must be named exports via barrel `index.ts`
- No comments in code unless essential
- Tailwind CSS for all styling; custom CSS only in `index.css` for theme tokens, animations, and global resets
- Reusable UI primitives live in `src/components/ui/`
- Utility functions live in `src/lib/`

## Environment Variables

Create a `.env` file (not committed) with:

```
VITE_GITHUB_TOKEN=<github_personal_access_token>
VITE_GITHUB_TOKEN_NGC=<optional_second_token_for_org_repos>
```

These are used by `useGitHubStats.ts` and the GitHub feature section to fetch live repository data.

## Stack

Vite 6 + React 19 + TypeScript 6 + Tailwind CSS v4 (with `@tailwindcss/vite` plugin)

**UI & Animation:**
- Radix UI primitives (navigation-menu, popover, slot, icons)
- Framer Motion (scroll-triggered animations)
- react-intersection-observer (viewport detection, `triggerOnce`)
- shiki (syntax highlighting for GitHub README previews)
- class-variance-authority (component variant API)

**Icons:**
- lucide-react
- react-icons

**SEO & Analytics:**
- react-helmet-async (document head management)
- @vercel/analytics
- @vercel/speed-insights

## Git & Deployment

- Always push to the `main` branch
- Do not commit `node_modules`, `dist`, `.env` files, or `*.local`
- Commit `.env.example` only (no secrets)

## Verification

- TypeScript: `npx tsc -b` (must pass with zero errors)
- Build: `npx vite build`
- Lint: `npm run lint`
