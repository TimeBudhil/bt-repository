# bt-portfolio: Plan

Ordered phases of R-ids from [REQUIREMENTS.md](REQUIREMENTS.md). No task text here; tasks live in `phases/NN-slug/tasks/`.

_Last updated: 2026-12-07_

## Phases

| # | Phase | R-ids | N-ids checked here | Blocked by | Status |
|---|---|---|---|---|---|
| 01 | Local deployment | R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2 | N1.2, N1.3, N2.1, N2.2, N2.3, N3.1, N3.2, N3.3, N5.1, N5.2 | none | `✅` |
| 02 | Refinement | R5.6, R10 | N2.4 | 01 | `⬜` |
| 03 | Domain and Vercel launch | R9.3, R9.4, R9.5 | N1.1, N4.1, N6.1 | 02 | `⬜` |

**Parallel:** none; 02 refines the finished site from 01, and 03 launches only after refinement (Budhil, 2026-12-07).

## 02: Refinement

- **Closes:** R5.6 header pill hides on scroll down, returns on scroll up; R10 dark theme (R10.1 token block, R10.2 light by default, R10.3 header theme toggle, R10.4 choice remembered before first paint).
- **Why here:** polishes the finished site from 01 before it goes public. R10.1's values wait on O3 (dark palette from a prototype round, D17). Font, layout and micro-animation rows (O1, O4, O5) join this phase after their prototype rounds and a second grill-requirements pass.
- **Done when:** the theme toggle switches light and dark, the choice survives a reload with no flash, the dark-theme contrast test passes, and the header hides on scrolling down and returns on scrolling up.
- **Phase doc:** not written yet

## 03: Domain and Vercel launch

- **Closes:** R9.3 Vercel production and preview deploys; R9.4 www.budhilthijm.com via Route 53 with apex and http redirects; R9.5 SPA rewrite for deep links on refresh.
- **Why here:** launches only after refinement (02); needs the finished site (D7). Mostly steps Budhil runs by hand in the Vercel and AWS consoles; the phase doc lists them as action steps.
- **Done when:** https://www.budhilthijm.com serves the site, `http://budhilthijm.com` redirects to it, refreshing a thought URL returns 200, and Lighthouse mobile Performance is ≥ 95 on production.
- **Phase doc:** not written yet

## Not planned

- **S4** background warm-up, **S7** interaction sounds: wait until refinement (02) is done; either joins a new phase when promoted with `/amend`.
- **S2** audience variants, **S3** GitHub heatmap, **S5** RSS, **S6** Vercel Analytics: wait until after launch (phase 03); any of them gets a new phase when promoted with `/amend`.
