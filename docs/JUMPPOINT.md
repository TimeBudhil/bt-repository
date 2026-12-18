# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-17_

## Next

- **All planned phases are `✅`** (01 Local deployment, 02 Refinement, 03 Domain and AWS launch; `v1.0.0` live at https://www.budhilthijm.com). The grill for the next phase is written into [REQUIREMENTS.md](REQUIREMENTS.md) (R15–R17 and new rows under R5, R6, R8, R10–R13), not yet committed and not yet in [PLAN.md](PLAN.md).
- **Next action:** prototyping. Run `/budhilthijm-skills:prototype` for the D60 round in `../prototypes`: the dark palette (O3), the font and text sizes about two steps larger (O6) and the glass sheet fill (O7). Record each pick as a D-id and close O3, O6 and O7.
- **After that:** `to-plan` adds the new phase to PLAN (it ends with release `v1.1.0`); nothing runs in parallel.

## Open questions

- [O3](REQUIREMENTS.md#open-questions): dark-theme palette; blocks R10.5 and N2.6.
- [O6](REQUIREMENTS.md#open-questions): font and text sizes; blocks R11.3.
- [O7](REQUIREMENTS.md#open-questions): glass sheet fill; blocks the menu-visibility fix.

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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. No phase folders now (03 archived) |
