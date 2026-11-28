# JC Loguiber Portfolio

> **Personal software-development portfolio for Jhon Carlo L. Loguiber, focused on operational software, client engagements, selected work, and project conversations.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![License](https://img.shields.io/badge/License-Private-red)](#license)

| Field | Value |
|---|---|
| Status | Active |
| Owner | Jhon Carlo L. Loguiber |
| Last Updated | 2026-11-15 |
| Runtime | Vite client app + Express project-data API |
| Package Manager | npm |
| Source Module | `src/` |
| Related Docs | `AGENTS.md` |

## Table Of Contents

- [Overview](#overview)
- [Context](#context)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Content Sections](#content-sections)
- [Assets](#assets)
- [Security And Privacy](#security-and-privacy)
- [Testing And Verification](#testing-and-verification)
- [Deployment](#deployment)
- [Rollback](#rollback)
- [Troubleshooting](#troubleshooting)
- [Maintenance Notes](#maintenance-notes)
- [Changelog](#changelog)
- [License](#license)

## Overview

This is a multi-page personal portfolio for an independent software developer. It explains client engagement options from focused workflow improvements to larger operational systems, then supports those offers with project examples, delivery approach, experience, and a project-contact path.

The site uses React, Vite, and client-side routes. Express supplies public GitHub project diagrams. Pages include Services, Selected Work, How I Work, About, the Live CV, Architecture, and Contact.

## Context

The portfolio is designed for prospective clients seeking internal software, integrations, workflow automation, or production-minded system development. Work completed within an employer context is attributed as such. Pricing and availability promises are not published.

## Architecture

| Component | Path | Responsibility |
|---|---|---|
| Root app | `src/App.tsx` | Navigation, SEO metadata, analytics, and section composition |
| Feature sections | `src/features/` | Self-contained content sections with component, data, and barrel export |
| Shared metadata | `src/shared/` | Navigation sections and shared TypeScript types |
| Live CV | `src/features/cv/` | Portfolio-native CV with experience, skills, references, and A4/Letter/Legal print options |
| UI primitives | `src/components/ui/` | Button, navigation menu, popover |
| Utilities | `src/lib/utils.ts` | Shared className helper |
| Public assets | `public/` | CV, profile images, org images, project screenshots, favicon |

Project layout:

```text
jc-loguiber-portfolio/
+-- src/
|   +-- components/ui/       # Reusable UI primitives
|   +-- features/
|   |   +-- hero/
|   |   +-- objective/
|   |   +-- skills/
|   |   +-- experience/
|   |   +-- projects/
|   |   +-- cv/
|   |   +-- github/
|   |   +-- education/
|   |   +-- awards/
|   |   `-- footer/
|   +-- shared/              # navigation and shared types
|   +-- App.tsx
|   +-- index.css
|   `-- main.tsx
+-- public/
|   +-- cv.pdf
|   +-- profilepicture.jpg
|   +-- helmet.png
|   `-- websites/
+-- AGENTS.md
`-- package.json
```

## Installation

Prerequisites:

- Node.js compatible with Vite 8 and TypeScript 6
- npm

Install dependencies:

```bash
cd jc-loguiber-portfolio
npm install
```

## Configuration

The site can run without environment variables. The Express project-data API can use optional server-side GitHub tokens to increase API limits.

| Variable | Required | Description |
|---|---:|---|
| `GITHUB_TOKEN` | No | Server-only token for personal-account repository data |
| `GITHUB_TOKEN_NGC` | No | Server-only token for Northman Gaming Corporation repository data |

Keep these values in the server runtime environment, never in client-exposed variables. Use fine-grained read-only tokens with only the required repository access.

## Usage

Start the development server:

```bash
npm run dev
```

Build the static app:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run lint:

```bash
npm run lint
```

## Content Sections

| Section | Path | Notes |
|---|---|---|
| Home | `src/features/home/HomePageLayout.tsx` | Client problems, offer summary, selected work, contact action |
| Services | `src/pages/ServicesPage.tsx` | Engagement sizes, example scopes, proposal contents |
| How I Work | `src/pages/ExperiencePage.tsx` | Delivery process and relevant experience |
| About | `src/pages/AboutPage.tsx` | Profile, technical range, education, recognition |
| Live CV | `src/features/cv/LiveCVPage.tsx` | Resume-based experience, education, leadership, and skills |
| Selected Work | `src/pages/ProjectsPage.tsx` | Project examples and contribution attribution |
| Architecture | `src/features/flows/` | Public README diagrams with loading, retry, and empty states |
| Project details | `src/features/projects/ProjectCaseStudyPage.tsx` | Context, contribution, constraints, decisions |
| Contact | `src/pages/ContactPage.tsx` | Email-based project brief entry point |
| Shared navigation and footer | `src/features/{navigation,layout}/` | Site-wide wayfinding and contact actions |

Feature convention:

```text
src/features/example/
+-- Example.tsx
+-- example.data.ts
`-- index.ts
```

Use barrel exports for feature imports, for example:

```ts
import { Hero } from './features/hero'
```

## Assets

Important public files:

| Asset | Purpose |
|---|---|
| `public/portrait-client.jpg` | Compressed portrait used on the site |
| `public/social-card.jpg` | 1200x630 social sharing image |
| `public/favicon.svg` | Browser favicon |
| `public/Incredible.jpg` | Organization avatar |
| `public/Northman.jpg` | Organization avatar |
| `public/Sinbad.jpg` | Organization avatar |
| `public/websites/*.png` | Project screenshots |

When replacing assets, keep filenames stable unless the corresponding data files and metadata are updated too.

## Security And Privacy

- Do not commit write-capable GitHub tokens.
- `VITE_GITHUB_TOKEN` and `VITE_GITHUB_TOKEN_NGC` are exposed to site visitors through the compiled frontend bundle.
- Use read-only fine-grained GitHub tokens when private repo stats are needed.
- `sessionStorage` caches GitHub stat summaries for one hour under `gh_stats`.
- The public CV and images are intentionally served from `public/`; review them before deployment.

## Testing And Verification

Run checks:

```bash
npm run lint
npm run build
```

Manual checks:

| Check | Expected Result |
|---|---|
| Navigation | Section nav scrolls to each section and updates hash |
| Mobile menu | Popover opens, links work, and closes after selection |
| SEO metadata | Page title, description, and preview image are present |
| Live CV page | `/cv` shows experience, skills, and reference names/roles; phone numbers are kept private |
| Resume PDF | `/cv.pdf` opens or downloads the public PDF |
| GitHub section | Repos load when tokens are configured; fallback UI does not break without tokens |
| Project screenshots | Images in `public/websites/` render |
| Build output | `dist/` contains static site files |

## Deployment

This is a static Vite app and can be deployed to Vercel, Netlify, GitHub Pages, S3/static hosting, or any static web server.

Production build:

```bash
npm run build
```

Static output:

```text
dist/
```

For Vercel:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

## Rollback

1. Revert to the previous static deployment.
2. Restore previous environment variables if token configuration changed.
3. Verify hero, navigation, project images, GitHub section, and CV download.

## Troubleshooting

| Symptom | Likely Cause | Check |
|---|---|---|
| GitHub stats are empty | Missing token, rate limit, or token scope issue | Browser console and GitHub API responses |
| README modal fails | Repository has no README or token lacks access | Network response for GitHub README request |
| Images are missing | Public filename changed | `public/` file names and project data references |
| Build fails | TypeScript or dependency issue | `npm run build` output |
| Mobile nav does not close | Route hash or popover state issue | `src/App.tsx` `scrollTo` behavior |

## Maintenance Notes

- Keep feature sections under roughly 200 lines by moving content into `*.data.ts`.
- Shared data types belong in `src/shared/types.ts`.
- New feature sections should follow the `Component.tsx`, `feature.data.ts`, `index.ts` pattern.
- Prefer Tailwind utilities for styling; reserve custom CSS for global resets and animations.
+ Update `src/features/cv/cv.data.ts`, `public/cv.pdf`, and hero/contact data together when career details change.

## Changelog

| Date | Change | Author |
|---|---|---|
| 2026-07-03 | Replaced Vite starter README with structured portfolio, config, verification, and deployment guide | Codex |

## License

Private - Jhon Carlo L. Loguiber.
