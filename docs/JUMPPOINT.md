# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-17_

## Next

- **Phase 04: v1.1.0: Project pages and dark mode:** `⬜`, blocked by nothing (03 is `✅`; v1.0.0 is live at https://www.budhilthijm.com). Closes R5.5, R6.2, R6.6, R8.5, R10.5, R10.6, R10.7, R10.8, R11.3, R12.2, R12.3, R13.6, R13.8, R15, R16, R17, R18, and checks N1.6, N1.7, N1.8, N2.6, N2.7, N2.8, N4.1, N5.3. Ends with release `v1.1.0`. See [PLAN.md § 04](PLAN.md#04-v110-project-pages-and-dark-mode).
- **Next action:** `/budhilthijm-skills:implement-phase 04`. Frontier (no blockers): tasks 01, 02, 03, 05, 06, 07, 08, 09 of 18, all `⬜`. Before task 03 is built, reset R12.2 from `✅` to `⬜` with update-status (it is tagged `✅` from phase 02 but now describes the frosted fill). Context: [phases/04-v1-1-0-project-pages-and-dark-mode/phase.md](phases/04-v1-1-0-project-pages-and-dark-mode/phase.md).
- **After that:** nothing is planned after 04; it is the only open phase, so no parallel work. S15 (comments) would get a new phase after 04 if promoted with `/amend`. The phase 04 REQUIREMENTS, PLAN, HISTORY, VISUAL-IDENTITY and GLOSSARY edits and its phase folder are not committed yet.

## Open questions

None blocking. (O3, O6 and O7 were closed by D65-D67 in the D60 prototype round.)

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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. Phase 04 only: phase doc and 18 tasks, all `⬜` ready |
