# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-17_

## Next

- **Phase 04: v1.1.0: Project pages and dark mode:** `🟡`, blocked by nothing (03 is `✅`; v1.0.0 is live at https://www.budhilthijm.com). Tasks 01-17 are `✅` on branch `phase/04-v1-1-0-project-pages-and-dark-mode` (not yet merged to main; merge mode is by hand, D21); task 18 is the only one left. Closes R5.5, R6.2, R6.6, R8.5, R10.5, R10.6, R10.7, R10.8, R11.3, R12.2, R12.3, R13.6, R13.8, R15, R16, R17, R18, and checks N1.6, N1.7, N1.8, N2.6, N2.7, N2.8, N4.1, N5.3. See [PLAN.md § 04](PLAN.md#04-v110-project-pages-and-dark-mode).
- **Next action:** release v1.1.0, then Budhil's end-to-end review. In order: (1) run `npm run check` on the phase branch; (2) run review-phase on the branch and fix findings; (3) Budhil merges the phase branch into main by hand, after `python3 /Users/budhilscomputer/repos/budhil-thijm-skills/skills/implement-phase/scripts/check_attribution.py --branch phase/04-v1-1-0-project-pages-and-dark-mode --base main`; (4) he publishes release `v1.1.0` and re-pastes the CloudFront Function (note in the untracked `docs/DEPLOY.md`); (5) he does task 18's live checks: PageSpeed performance >= 95 on a project page, accessibility 100 in light and dark, SEO >= 95; curl and LinkedIn Post Inspector on a project URL and the main URL (tasks 15 and 16's moved checks); the acceptance look; (6) mark 18 `✅`, archive phase 04, refresh JUMPPOINT. Context: [phases/04-v1-1-0-project-pages-and-dark-mode/phase.md](phases/04-v1-1-0-project-pages-and-dark-mode/phase.md), [task 18](phases/04-v1-1-0-project-pages-and-dark-mode/tasks/18-v1-1-0-release-and-verification.md).
- **After that:** nothing is planned after 04; it is the only open phase, so no parallel work. Further performance work (e.g. preloading `page.tsx` project chunks, preview image variants) is deferred to a later phase by Budhil's call. S15 (comments) would get a new phase if promoted with `/amend`.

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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. Phase 04 only: phase doc and 18 tasks; 01-17 `✅`, 18 `⬜` |
