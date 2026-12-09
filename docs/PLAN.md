# bt-portfolio: Plan

Ordered phases of R-ids from [REQUIREMENTS.md](REQUIREMENTS.md). No task text here; tasks live in `phases/NN-slug/tasks/`.

_Last updated: 2026-12-08_

## Phases

| # | Phase | R-ids | N-ids checked here | Blocked by | Status |
|---|---|---|---|---|---|
| 01 | Local deployment | R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2 | N1.2, N1.3, N2.1, N2.2, N2.3, N3.1, N3.2, N3.3, N5.1, N5.2 | none | `✅` |
| 02 | Refinement | R5.6, R8.4, R11, R12, R13 | N1.4, N1.5, N2.5 | 01 | `✅` |
| 03 | Domain and AWS launch | R9.3, R9.4, R9.5, R9.6, R9.7, R9.8, R14 | N1.1, N4, N6.1, N7 | 02 | `🟡` |

**Parallel:** none; 02 refines the finished site from 01, and 03 launches only after refinement (Budhil, 2026-12-07).

## 03: Domain and AWS launch

- **Closes:** R9.3 a published Release deploys to S3 + CloudFront (no deploy on push, no PR previews); R9.4 www.budhilthijm.com via Route 53 with apex and http redirects; R9.5 SPA rewrite for deep links on refresh; R9.6 release tag must be on `main`; R9.7 Cache-Control by file type; R9.8 missing files return 404; R14 the gitignored deploy guide `docs/DEPLOY.md` with its curl checklist.
- **Why here:** launches only after refinement (02); needs the finished site (D7). Mostly steps Budhil runs by hand in the AWS console from the deploy guide (D32), not the phase doc; deploys run on a published Release (D34) on CloudFront's Free plan (D38).
- **Done when:** publishing release `v1.0.0` makes https://www.budhilthijm.com serve the site; the deploy guide's curl checklist passes (http and apex redirect, a refreshed thought returns 200 with `noindex`, a missing file returns 404, security headers present); Lighthouse mobile Performance is ≥ 95 on production.
- **Phase doc:** [phases/03-domain-and-aws-launch/phase.md](phases/03-domain-and-aws-launch/phase.md) · [8 tasks](phases/03-domain-and-aws-launch/tasks/)

## Not planned

- **S8–S12** dark mode (token block, light by default, theme toggle, remembered theme, dark contrast): put off from 02; joins a new phase when promoted with `/amend`.
- **S4** background warm-up, **S7** interaction sounds: wait until refinement (02) is done; either joins a new phase when promoted with `/amend`.
- **S2** audience variants, **S3** GitHub heatmap, **S5** RSS, **S6** visit analytics: wait until after launch (phase 03); any of them gets a new phase when promoted with `/amend`.
- **S13** click animation toggle, **S14** hidden achievements and easter eggs: wait until refinement (02) ships the ring; either joins a new phase when promoted with `/amend`.
