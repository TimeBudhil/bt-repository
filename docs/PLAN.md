# bt-portfolio: Plan

Ordered phases of R-ids from [REQUIREMENTS.md](REQUIREMENTS.md). No task text here; tasks live in `phases/NN-slug/tasks/`.

_Last updated: 2026-12-17_

## Phases

| # | Phase | R-ids | N-ids checked here | Blocked by | Status |
|---|---|---|---|---|---|
| 01 | Local deployment | R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2 | N1.2, N1.3, N2.1, N2.2, N2.3, N3.1, N3.2, N3.3, N5.1, N5.2 | none | `✅` |
| 02 | Refinement | R5.6, R8.4, R11, R12, R13 | N1.4, N1.5, N2.5 | 01 | `✅` |
| 03 | Domain and AWS launch | R9.3, R9.4, R9.5, R9.6, R9.7, R9.8, R14 | N1.1, N4, N6.1, N7 | 02 | `✅` |
| 04 | v1.1.0: Project pages and dark mode | R5.5, R6.2, R6.6, R8.5, R10.5, R10.6, R10.7, R10.8, R11.3, R12.2, R12.3, R13.6, R13.8, R15, R16, R17, R18 | N1.6, N1.7, N1.8, N2.6, N2.7, N2.8, N4.1, N5.3 | 03 | `✅` |

**Parallel:** none; 02 refines the finished site from 01, 03 launches only after refinement (Budhil, 2026-12-07), and 04 is one phase on top of the live site (Budhil, 2026-12-17).

## 04: v1.1.0: Project pages and dark mode

- **Closes:** R5.5 mobile menu icon and frosted sheet; R6.2 project rows link to project pages; R6.6 copy-email button; R8.5 blob fade-in; R10.5–R10.8 dark theme (P1a tokens, light by default, theme switch, remembered choice); R11.3 one-step larger text and labels; R12.2, R12.3 frosted pill and Contact me button; R13.6 circle transition for projects; R13.8 SVG arrows and icons; R15 project pages; R16 project previews; R17 site links; R18 project link previews (OG pages).
- **Why here:** builds on the live v1.0.0 site from 03 and ends with release `v1.1.0`. R5.5, R6.2, R8.5, R11.3, R12.2, R12.3 and R13.6 rework rows built in 01 and 02, so they are re-planned here while those frozen phases keep their capabilities. The D60 prototype round settled its look (D65–D67).
- **Done when:** `v1.1.0` is live at www.budhilthijm.com: a project page and its preview work, the theme switch flips to the P1a dark theme with no flash, the pill, Contact me button and menu sheet are frosted, and Lighthouse Accessibility is 100 on the main page and a project page in both themes.
- **Phase doc:** [phases/04-v1-1-0-project-pages-and-dark-mode/phase.md](phases/04-v1-1-0-project-pages-and-dark-mode/phase.md) · [18 tasks](phases/04-v1-1-0-project-pages-and-dark-mode/tasks/)

## Not planned

- **S4** background warm-up, **S7** interaction sounds: wait until refinement (02) is done; either joins a new phase when promoted with `/amend`.
- **S2** audience variants, **S3** GitHub heatmap, **S5** RSS, **S6** visit analytics: wait until after launch (phase 03); any of them gets a new phase when promoted with `/amend`.
- **S13** click animation toggle, **S14** hidden achievements and easter eggs: wait until refinement (02) ships the ring; either joins a new phase when promoted with `/amend`.
- **S15** comments on thoughts and projects: needs a backend and moderation; gets a new phase after 04 when promoted with `/amend`.
