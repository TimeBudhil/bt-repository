# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-07_

## Next

- **Phase 02: Refinement:** `⬜`, blocked by nothing (01 is `✅`). Closes R5.6, R10. See [PLAN.md § 02](PLAN.md#02-refinement).
- **Next action:** run `to-phase-doc` on phase 02; it has no phase folder yet.
- **After that:** phase 03 Domain and Vercel launch, once 02 is `✅`. No phases run in parallel.

## Open questions

- [O3](REQUIREMENTS.md#open-questions): dark-theme palette; blocks R10.1's values.
- [O1](REQUIREMENTS.md#open-questions): font pairing; its rows join phase 02 after a prototype round.
- [O4](REQUIREMENTS.md#open-questions): content-block layout; its rows join phase 02 after a prototype round.
- [O5](REQUIREMENTS.md#open-questions): micro-animations; its rows join phase 02 after a prototype round.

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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. None exist now (01 archived; 02 not started) |
