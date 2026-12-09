# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-09_

## Next

- **Phase 03: Domain and AWS launch:** `🟡`, blocked by nothing (02 is `✅`). Closes R9.3, R9.4, R9.5, R9.6, R9.7, R9.8, R14. See [PLAN.md § 03](PLAN.md#03-domain-and-aws-launch). `v1.0.0` is live at https://www.budhilthijm.com; tasks 01–07 are `✅`.
- **Next action:** finish the rest of phase 03 first: [task 08](phases/03-domain-and-aws-launch/tasks/08-tests-verification.md) (tests and verification pass, incl. R9.6 phase-branch release and Lighthouse on production), via `/budhilthijm-skills:implement-phase 03 08`, which then reviews and archives the phase. Then phase 04, **Deployment refinements** (not yet in REQUIREMENTS or PLAN: run `grill-requirements`, then `to-plan`): the mobile menu is hard to see (accessibility and visibility pass, checkable in macOS/iOS simulators); mobile arrows render as an emoji instead of the plain text arrow (no emoji, and arrows visible by default on touch, since there's no hover). Phase 04 ends with a new deployment (a new release). Context: [phases/03-domain-and-aws-launch/phase.md](phases/03-domain-and-aws-launch/phase.md).
- **After that:** phase 04 Deployment refinements, once phase 03 is archived; nothing runs in parallel. The Stretch items under "Not planned" in [PLAN.md](PLAN.md) need `/amend` to join a phase.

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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. Only phase 03 has a folder: tasks 01–07 `✅`, 08 `⬜` ready |
