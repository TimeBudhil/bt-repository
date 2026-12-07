# bt-portfolio: Plan

Ordered phases of R-ids from [REQUIREMENTS.md](REQUIREMENTS.md). No task text here; tasks live in `phases/NN-slug/tasks/`.

_Last updated: 2026-12-07_

## Phases

| # | Phase | R-ids | N-ids checked here | Blocked by | Status |
|---|---|---|---|---|---|
| 01 | Local deployment | R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2 | N1.2, N1.3, N2.1, N2.2, N2.3, N3.1, N3.2, N3.3, N5.1, N5.2 | none | `🔵` |
| 02 | Domain and Vercel launch | R9.3, R9.4, R9.5 | N1.1, N4.1, N6.1 | 01 | `⬜` |

**Parallel:** none; 02 needs a finished site from 01.

## 01: Local deployment

- **Closes:** R1 module boundaries; R2 section registry; R3 content and loaders; R4 design tokens; R5 layout and chrome (glass header pill, rail, hero, mobile menu); R6 sections (About, Projects, Kind words, Thoughts, Contact); R7 routing (deep links, thought pages, 404, lazy chunks); R8 background motion; R9.1 `npm run check`; R9.2 GitHub Actions check on PRs.
- **Why here:** every feature and the architecture they share (D1, D2, D6) come first; nothing in 02 can be launched without them. Built on placeholder content; O1 (heading font) only touches R4.1 type tokens and can be settled during the phase.
- **Done when:** `npm run check` passes, and `npm run build && npm run preview` serves the full site locally with every section, working `/#section` and `/thoughts/:slug` deep links, and Lighthouse Accessibility = 100.
- **Phase doc:** [phases/01-local-deployment/phase.md](phases/01-local-deployment/phase.md) · [14 tasks](phases/01-local-deployment/tasks/)

## 02: Domain and Vercel launch

- **Closes:** R9.3 Vercel production and preview deploys; R9.4 www.budhilthijm.com via Route 53 with apex and http redirects; R9.5 SPA rewrite for deep links on refresh.
- **Why here:** needs the finished site from 01 (D7). Mostly steps Budhil runs by hand in the Vercel and AWS consoles; the phase doc lists them as action steps. Public launch waits on O2 (real content replacing placeholders).
- **Done when:** https://www.budhilthijm.com serves the site, `http://budhilthijm.com` redirects to it, refreshing a thought URL returns 200, and Lighthouse mobile Performance is ≥ 95 on production.
- **Phase doc:** not written yet

## Not planned

- **S1** dusk theme, **S4** background warm-up: wait until the light theme is live; R4.2 makes S1 one token block.
- **S2** audience variants, **S3** GitHub heatmap, **S5** RSS, **S6** Vercel Analytics: wait until after launch (phase 02); any of them gets a new phase when promoted with `/amend`.
