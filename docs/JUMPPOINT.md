# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-07_

## Next

- **Phase 02: Refinement:** `⬜`, blocked by nothing (01 is `✅`); R10.1's values wait on O3. Closes R5.6, R10 (checks N2.4). See [PLAN.md § 02](PLAN.md#02-refinement).
- **Next action:** prototyping first (D17). Build prototype rounds in `../prototypes` (the Vite app with the `?variant=` switcher) for the font pairing (O1), the dark-theme palette (O3), the content-block layout (O4) and micro-animations (O5). Budhil picks a winner from each; record the winners in [VISUAL-IDENTITY.md](VISUAL-IDENTITY.md). Then run `grill-requirements` again to turn them into rows, then `to-plan` if the phases change, then `to-phase-doc` on 02. No phase doc yet (`phases/` doesn't exist).
- **After that:** phase 03 Domain and Vercel launch (R9.3, R9.4, R9.5), unblocked once 02 is `✅`. Nothing runs in parallel.

## Open questions

- [O1](REQUIREMENTS.md#open-questions): font pairing, picked from a prototype round.
- [O3](REQUIREMENTS.md#open-questions): dark-theme palette, picked from a prototype round; blocks R10.1's values.
- [O4](REQUIREMENTS.md#open-questions): content-block layout, picked from a prototype round.
- [O5](REQUIREMENTS.md#open-questions): micro-animations, picked from a prototype round.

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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. None now: 01 is archived, 02 and 03 have no phase doc yet |
