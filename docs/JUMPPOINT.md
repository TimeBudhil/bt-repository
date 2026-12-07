# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-07_

## Next

- **Phase 02: Domain and Vercel launch:** `⬜`, blocked by nothing in PLAN (01 is `✅`), but held: refinement comes before deployment (Budhil, 2026-12-07). Closes R9.3, R9.4, R9.5. See [PLAN.md § 02](PLAN.md#02-domain-and-vercel-launch).
- **Next action:** add a refinement phase ahead of 02. List what to refine on the personalized site (content merged in PR #3), record it as R/S changes with `/amend`, then re-run `to-plan` so the refinement phase comes before 02, then `to-phase-doc` on it. Use the same `/amend` pass for the hosting move from Vercel to AWS (D7, D11, R9.3, N6.1, plus N4.1: thought pages get a title and `noindex`) and to close O2. No phase folder exists yet.
- **After that:** phase 02 (renamed for AWS), once refinement is `✅`. Nothing runs in parallel.

## Open questions

- [O2](REQUIREMENTS.md#open-questions): real content replacing the placeholders. It blocks launch (R9.4), but PR #3 delivered it, so close it with `/amend`.

## Read rules

- **Start of a session:** this file, then the phase it names under Next.
- **What to build:** [REQUIREMENTS.md](REQUIREMENTS.md), only the R/N/D ids the phase lists (grep the id). Never the whole file.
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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. None now: 01 is archived to HISTORY; neither refinement nor 02 has a folder yet. |
