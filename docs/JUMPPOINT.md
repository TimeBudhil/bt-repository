# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-07_

## Next

- **Phase 01: Local deployment:** `🔵`, blocked by nothing. Closes R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2. See [PLAN.md § 01](PLAN.md#01-local-deployment). Merged to `main` and pushed to `origin` (github.com/TimeBudhil/bt-repository) with `phase/01-local-deployment`; 12 of 14 tasks `✅`.
- **Next action:** verify the two `🔵` tasks, both on `phase/01-local-deployment`, then mark them `✅` with `update-status` and rerun `implement-phase` on phase 01 to review the branch and archive the phase:
  - [01](phases/01-local-deployment/tasks/01-scaffold-check-pipeline.md): R9.2, open a PR with a failing test and see the `check` job fail on GitHub, then enable branch protection requiring `check` on `main`.
  - [14](phases/01-local-deployment/tasks/14-readme-acceptance-pass.md): N3.1, a pass in Edge and iOS Safari (Chrome, Safari, Firefox done).
  - Context: [phases/01-local-deployment/phase.md](phases/01-local-deployment/phase.md).
- **After that:** phase 02 Domain and Vercel launch (blocked by 01). No phases run in parallel.

## Open questions

- [O1](REQUIREMENTS.md#open-questions): headings in sans (A2) or serif (A7)? Touches R4.1 type tokens only; can be settled during phase 01.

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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. Now: 01-local-deployment (14 tasks: 12 `✅`, 01 and 14 `🔵`) |
