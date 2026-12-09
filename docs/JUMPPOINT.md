# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-08_

## Next

- **Phase 03: Domain and AWS launch:** `⬜`, blocked by nothing (02 is `✅`, merged in PR #8). Closes R9.3, R9.4, R9.5. See [PLAN.md § 03](PLAN.md#03-domain-and-aws-launch). **Branch:** all phase 03 work (grill, phase doc, tasks) goes on `phase/03-domain-and-aws-launch`, its integration branch; name the phase folder `docs/phases/03-domain-and-aws-launch/` so implement-phase picks that branch up.
- **Next action:** write the phase doc for phase 03 with to-phase-doc, on `phase/03-domain-and-aws-launch`. The light grill is done (D30–D33): register budhilthijm.com in Route 53 (D30), the deploy job signs in with a GitHub OIDC role (D31), AWS resources are made by hand in the console from the phase doc's action steps (D32), and a CloudFront Function handles the SPA rewrite and apex-to-www redirect (D33). Hosting is AWS only (D7): a private S3 bucket behind CloudFront, TLS from ACM, GitHub Actions deploying `main` (R9.3, D11), under $2/month apart from the domain (N6.1). Cache headers were left to the phase doc. No phase folder yet.
- **After that:** to-tasks and implement-phase on 03. No later phases are planned; Stretch items wait until after launch ([PLAN.md § Not planned](PLAN.md#not-planned)).
- **Ideas:** Budhil's own list, [REQUIREMENTS.md § Ideas to consider / tasks for me to do](REQUIREMENTS.md#ideas-to-consider--tasks-for-me-to-do): Discord server links, "connect with me" in the profile, deep-link pages (for example photos with descriptions for About / where I'm from). Not in scope until promoted with amend.

## Open questions

None blocking.

## Read rules

- **Start of a session:** this file, then the phase it names under Next.
- **What to build:** [REQUIREMENTS.md](REQUIREMENTS.md), only the R/N/D ids the phase lists (grep the id). Never the whole file.
- **Flows:** [flows/INDEX.md](flows/INDEX.md) lists them. Read a flow file only by grepping `docs/flows/` for the phase's R-ids (to-phase-doc does); never whole.
- **Order and dependencies:** [PLAN.md](PLAN.md), only the current phase's section.
- **Terms:** [GLOSSARY.md](GLOSSARY.md) when writing phase docs or tasks.
- **The why behind a decision, or anything from the past:** [HISTORY.md](HISTORY.md), by grep only. Never opened by default.

## Update rules

| When this happens | Update |
|---|---|
| A requirement or decision is added or changed | REQUIREMENTS.md (next free id; ids never change), why + old text appended to HISTORY.md |
| A new term appears | GLOSSARY.md |
| Phases or their order change | PLAN.md |
| A task is claimed or finished, or a row is built | Status tags in the task file, REQUIREMENTS.md and PLAN.md |
| A phase is done | Archive it: summary to HISTORY.md, confirmed, then delete its `phases/NN-slug/` folder |
| A session ends | This file's "Next" |

Bump `_Last updated_` in each doc you change.

## The docs

| File | Holds |
|---|---|
| [JUMPPOINT.md](JUMPPOINT.md) | This file: next step, open questions, read/update rules, doc index (≤ 100 lines) |
| [REQUIREMENTS.md](REQUIREMENTS.md) | Summary, In-Scope R, Stretch S, Out-of-Scope X, Non-functional N, Decisions D, Open Questions O |
| [PLAN.md](PLAN.md) | Ordered phases of R-ids with dependencies and status (≤ 150 lines) |
| [GLOSSARY.md](GLOSSARY.md) | Domain terms |
| [HISTORY.md](HISTORY.md) | Append-only: decision reasons, superseded text, finished phases |
| [flows/INDEX.md](flows/INDEX.md) | One line per flow (F-id, kind, file, purpose), or `_None._`; flows in `flows/<kind>-<slug>.md` |
| [VISUAL-IDENTITY.md](VISUAL-IDENTITY.md) | Principles, tokens, layout, how it was picked |
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. None now: 01 and 02 are archived; 03 has no folder yet |
