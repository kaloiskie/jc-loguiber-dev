# Design system

## Direction

Client-facing independent software practice. Warm editorial surfaces and clear typography make the page approachable to business clients while real portfolio imagery and system screenshots demonstrate technical work.

## Palette

- Paper: `#f5f5ef`
- White: `#fffefa`
- Soft green: `#e9ede5`
- Deep green: `#183d35`
- Ink: `#1e2b27`
- Body text: `#52615a`
- Rust accent: `#cc5839`
- Rule: `#d9ddd7`

## Type

- Display: Space Grotesk
- Body: Inter
- Technical labels: JetBrains Mono, used sparingly
- Use sentence case, generous line height, and short paragraphs.

## Layout and imagery

- Shared maximum content width of 1280px with equal responsive side padding.
- Use the existing portrait and actual system screenshots; no stock photos presented as client work.
- Distinguish sections with composition and ground colour rather than nested cards.
- Small screens use one-column layouts and full-width primary actions where needed.

## Interaction

- Round primary actions, visible keyboard focus, semantic links and headings.
- Motion stays limited to short hover feedback; reduced-motion preferences are respected.
- Navigation exposes Services, Selected Work, How I Work, About, and a project conversation action.

## Live CV page reference

- Reference: [Hostinger CV template](https://palevioletred-hyena-375469.hostingersite.com/).
- Capture context: inspected on 2026-11-15 in Chromium at 1440 × 1000 and 390 × 844. The page branding identifies Inter and a white/gray palette. Layout and spacing notes below are visual estimates from those captures, not recovered source CSS.
- Observed layout: a centered white document panel on a very light gray canvas; a circular portrait and profile details share a two-column row on wide screens and stack on mobile; contact links sit below the summary; experience and education use thin horizontal rules and restrained typography.
- CV-only implementation: match the panel, neutral gray tones, Inter typography, portrait treatment, contact row, section dividers, and references on /cv. Keep the portfolio's existing warm green system on its other pages. Use the supplied resume as the source for career facts, omit phone numbers, list reference names and roles only, and use the existing portfolio portrait. The print dialog selects A4, Letter, or Legal paper; printed output hides the screen-only controls.
- Fidelity limit: the reference's content is a template; only its page structure and visual treatment inform this design.
