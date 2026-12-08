# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-08_

## Next

- **Phase 02: Refinement:** `🟡`, blocked by nothing (01 is `✅`). Closes R5.6, R8.4, R11, R12, R13. See [PLAN.md § 02](PLAN.md#02-refinement). Tasks 01, 03, 05, 06, 07, 09 are `✅`; [02](phases/02-refinement/tasks/02-shared-liquid-glass.md), [08](phases/02-refinement/tasks/08-hover-ripple-click-ring.md) and [10](phases/02-refinement/tasks/10-page-transitions-focus.md) are `🔵` on `phase/02-refinement`; [04](phases/02-refinement/tasks/04-contact-me-button.md) is `⬜`, waiting on 02.
- **Next action:** on `phase/02-refinement`, run a fix pass on [task 02](phases/02-refinement/tasks/02-shared-liquid-glass.md)'s glass under the amended R12.2 (add the missing white rim in Chrome, and the pill's resize animation). Then the user checks in the browser, against prototype AN5 (`../prototypes`, `anim-page.tsx` + `d-dark/themed-page.tsx`): task 02, the open items of [task 08](phases/02-refinement/tasks/08-hover-ripple-click-ring.md) (Click ring, 10s trace) and [task 10](phases/02-refinement/tasks/10-page-transitions-focus.md) (focus after open/back). After that, build [task 04](phases/02-refinement/tasks/04-contact-me-button.md) (Contact me button) with `implement-phase 02`. Context: [phases/02-refinement/phase.md](phases/02-refinement/phase.md).
- **After that:** phase 03 (Domain and Vercel launch), which 02 unblocks; nothing runs in parallel.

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
| [VISUAL-IDENTITY.md](VISUAL-IDENTITY.md) | Principles, tokens, layout, how it was picked (≤ 60 lines). Only when it exists |
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. Only `02-refinement/` exists (10 tasks, 6 `✅`, 3 `🔵`, 1 `⬜`); 01 is archived in HISTORY |
