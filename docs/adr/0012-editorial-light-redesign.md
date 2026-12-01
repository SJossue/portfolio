# ADR 0012: Editorial Light Redesign (supersedes 0003, 0006, 0008)

**Status**: Accepted
**Date**: 2026-12-01

## Context

The trifold hub, four immersive "worlds", Hyperspeed loader and post-processing bloom made
the site heavy and hard to scan. The desired direction is a calm, photo-led, light site
with simple tab navigation (references: justinemach.com, benlehrburger.com).

## Decision

- Replace the hub and worlds with four real routes used as tabs: `/`, `/projects`,
  `/experience`, `/education`, behind a shared centered `SiteNav`. The personal bio lives
  on the overview, so there is no separate `me` tab.
- Light editorial tokens (`paper`, `ink`, `muted`, `line`, `accent`) become the single
  color source; components stop hard-coding dark values.
- Tab transitions are a short `motion` fade/lift in `app/template.tsx`, disabled for
  reduced motion.
- Remove the trifold, glass-panel, WebGL and world-loader code, and the `three` and
  `postprocessing` dependencies if no longer used.
- Old world URLs permanently redirect to the new routes.

## Consequences

- Smaller bundle and faster LCP; server-rendered content on every tab.
- ADRs 0003, 0006 and 0008 are superseded. Old content data (`worlds.ts`) is removed.
- Dark mode is dropped for now; tokens make a future dark theme straightforward.
