# Editorial Light Redesign — Design

Date: 2026-12-01 · Branch: `redesign/editorial-light`

## Intent

Replace the trifold/four-worlds experience with a calm, photo-led, light site. A visitor
should understand who Jossue is within seconds, move between a handful of tabs without
thinking, and feel personality through photographs. "Less is more": immersive through
imagery and motion, never through chrome.

References (user-chosen): justinemach.com (three full-height photo columns, small lowercase
centered tab nav, short first-person copy, numbered "what I'm up to" list) and
benlehrburger.com (project cards: image on top, bold title, one sentence, `🕑 dates`,
`🔨 tools`, cards alternating sides with a large statement paragraph opposite).

## Goals

- Simple tab navigation, centered nav bar, animated transitions between tabs.
- Photography carries personality; real photos from `public/jossue`, `public/social`,
  `public/work`, `public/projects`, `public/hackathons`.
- Light, warm tone. One accent. Generous whitespace. Lowercase small nav labels.
- Information is easy to ingest: short blocks, clear hierarchy, details one click deeper.
- Preserve accessibility (semantic HTML, keyboard, visible focus, `aria-current`),
  reduced-motion support, and performance posture (LCP/CLS, next/image, server components).

## Non-goals / anti-goals

- No trifold, glass panels, CRT/cyber effects, WebGL, world-loader transition.
- No dark neon look. No new dependencies. No walls of text on first view.
- Do not change factual content (`src/content/*`) except where the layout needs a field.

## Routes (tabs)

| Tab        | Route                         | Replaces    |
| ---------- | ----------------------------- | ----------- |
| overview   | `/`                           | hub         |
| projects   | `/projects`, `/projects/[id]` | `/garage`   |
| experience | `/experience`                 | `/timeline` |
| education  | `/education`                  | `/student`  |
| me         | `/me`                         | `/real-me`  |

Secondary (footer links, restyled light): `/blog`, `/blog/[slug]`, `/resources`, `/book`
(+ cancel/reschedule), `/ivp-committee`. Old world URLs 301 to the new ones
(`next.config.ts`).

## Foundation (already built — do not rewrite)

- Tokens in `src/styles/globals.css` + `tailwind.config.ts`: `bg-paper`, `text-ink`,
  `text-muted`, `border-line`, `text-accent` / `bg-accent` (terracotta `#b4532a`).
  Font: Space Grotesk (`font-sans`), JetBrains Mono (`font-mono`) for dates/tools lines.
- `src/components/features/site/SiteNav.tsx`: wordmark left, tabs centered, active dot.
  It is `absolute` at top of every page (z-40). On `/` it is white text over photos; on
  all other routes ink on paper, so non-overview pages need ~`pt-24` top padding.
- `src/components/features/site/SiteFooter.tsx` renders in the root layout.
- `src/app/template.tsx` + `PageTransition` give each route a fade/lift entrance.
- Each page renders its own `<main id="main-content">`.

## Page specs

- **overview**: full-viewport three photo columns (center in color, sides grayscale),
  nav floating on top, subtle scroll cue. Below: short first-person intro lines,
  numbered "what I'm up to" (from `aboutData.currently`), and four quiet links to the tabs.
- **projects**: Ben-style. Intro line, then alternating rows: project card (image, title,
  one-sentence description, `🕑`/`🔨` mono line) and a large statement (the project's
  outcome) on the opposite side. Each card links to `/projects/[id]` (case study: scope,
  approach, outcome, lessons, gallery, before/after, links) reusing existing content.
- **experience**: light vertical list from `experienceData` (two bands: experience,
  leadership), logo/monogram, role, org, period, short description, tags.
- **education**: school/degree/minor/gpa/grad term, coursework, honors & certifications,
  research entries, all from `educationData` / `researchData`.
- **me**: photo-forward. Bio, a photo mosaic from `aboutData.images` + social photos
  (opens existing Lightbox), skills, languages, contact links/socials, "book a chat".

## Approaches considered

1. Keep route-per-world, restyle in place — cheapest but keeps shell/trifold coupling.
2. Rebuild as a single-page app with client tab state — most "immersive", but loses
   URLs/SEO and server components.
3. **Chosen:** shared layout + real routes per tab, motion-driven transitions. Keeps
   server rendering, deep links and sitemap; animation lives in `template.tsx`.

## Constraints

CLAUDE.md rules apply: `ui/` for primitives only, feature composition in `features/`,
server components by default, sorted imports with `@/` aliases, tests with behavior
changes, no dead code. Verify with lint, typecheck, test, build.
