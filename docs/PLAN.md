# bt-portfolio: Plan

Ordered phases of R-ids from [REQUIREMENTS.md](REQUIREMENTS.md). No task text here; tasks live in `phases/NN-slug/tasks/`.

_Last updated: 2026-12-08_

## Phases

| # | Phase | R-ids | N-ids checked here | Blocked by | Status |
|---|---|---|---|---|---|
| 01 | Local deployment | R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2 | N1.2, N1.3, N2.1, N2.2, N2.3, N3.1, N3.2, N3.3, N5.1, N5.2 | none | `✅` |
| 02 | Refinement | R5.6, R8.4, R11, R12, R13 | N1.4, N1.5, N2.5 | 01 | `🔵` |
| 03 | Domain and Vercel launch | R9.3, R9.4, R9.5 | N1.1, N4.1, N6.1 | 02 | `⬜` |

**Parallel:** none; 02 refines the finished site from 01, and 03 launches only after refinement (Budhil, 2026-12-07).

## 02: Refinement

- **Closes:** R5.6 header pill hides on scroll down, returns on scroll up; R8.4 tuned blob look; R11 Newsreader typography; R12 band, liquid glass and Contact me button; R13 micro-animations.
- **Why here:** polishes the finished site from 01 before it goes public, from the prototype picks (D15, D18, D19, D20). Also rebuilds R6.5 (contact logo items) and R8.1 (updraft), reworded in place but listed under frozen 01.
- **Done when:** on a manual pass with `npm run check` green, the main page reads in Newsreader on the band, the header pill and Contact me are liquid glass, contact shows three logo items, blobs rise in the updraft, the D19 animations play and all stop under reduced motion, and the header hides on scroll down and returns on scroll up.
- **Phase doc:** [phases/02-refinement/phase.md](phases/02-refinement/phase.md) · [10 tasks](phases/02-refinement/tasks/)

## 03: Domain and Vercel launch

- **Closes:** R9.3 Vercel production and preview deploys; R9.4 www.budhilthijm.com via Route 53 with apex and http redirects; R9.5 SPA rewrite for deep links on refresh.
- **Why here:** launches only after refinement (02); needs the finished site (D7). Mostly steps Budhil runs by hand in the Vercel and AWS consoles; the phase doc lists them as action steps.
- **Done when:** https://www.budhilthijm.com serves the site, `http://budhilthijm.com` redirects to it, refreshing a thought URL returns 200, and Lighthouse mobile Performance is ≥ 95 on production.
- **Phase doc:** not written yet

## Not planned

- **S8–S12** dark mode (token block, light by default, theme toggle, remembered theme, dark contrast): put off from 02; joins a new phase when promoted with `/amend`.
- **S4** background warm-up, **S7** interaction sounds: wait until refinement (02) is done; either joins a new phase when promoted with `/amend`.
- **S2** audience variants, **S3** GitHub heatmap, **S5** RSS, **S6** Vercel Analytics: wait until after launch (phase 03); any of them gets a new phase when promoted with `/amend`.
- **S13** click animation toggle, **S14** hidden achievements and easter eggs: wait until refinement (02) ships the ring; either joins a new phase when promoted with `/amend`.
