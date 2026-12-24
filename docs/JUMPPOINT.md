# bt-portfolio: Jumppoint

Read this first, every session. It points to the rest; read only what the task needs.

_Last updated: 2026-12-23_

## Next

- **All phases done:** phases 01-04 are `✅`; v1.1.4 is the latest release (deploy succeeded) at https://www.budhilthijm.com; newer content commits on main are not released. Live checks were run at v1.1.0, not since. See [PLAN.md](PLAN.md).
- **Next action:** continue prototyping the horizontal pages with `/budhilthijm-skills:prototype`. No phase folder exists to read.
- **After that:** once a variant is picked, record the verdict (D-id in [REQUIREMENTS.md](REQUIREMENTS.md), one [HISTORY.md](HISTORY.md) entry), then `grill-requirements` to scope the build, then `to-plan`. Also still deferred for that grill: performance work (preloading `page.tsx` project chunks, preview image variants); S15 (comments) needs `/amend` to be promoted.

**Prototype:** `prototypes/horizontal-pages/` is gitignored: it is only on Budhil's machine, not in the repo. `npm run dev`, then http://localhost:5173/prototypes/horizontal-pages/index.html?variant=A ; `[` and `]` switch variants.

- **A, Panorama:** pages side by side, edge arrows. "Panorama is best" over B (open book) and C (spines), which are out of the switcher but still on disk.
- **D (alternative Budhil asked for):** See more buttons on the home overview open the expanded pages; the top nav only jumps to home sections.
- **E, F (same nav rule):** E is sideways rows (one section per screen, expanded page to its right); F opens the expanded page in the right half.
- No pick between A, D, E, F; no verdict recorded. Rendering, types and lint were checked; no visual check of D, E, F reported.

**Changes Budhil wants** (requests only: none is a requirement, none is built in the real site):

- **Navigation:** left/right pages instead of one vertical scroll; about, projects, kind words, thoughts and contact get their own more in-depth pages; the first page stays close to the current main page; unlabelled arrows centred on the left and right edges.
- **Landing:** personal photo; the Contact me button opens the contact page.
- **Thoughts:** sort, tags, like/dislike.
- **Projects:** sortable (first option called "Default"); a See more for projects with no article of their own.
- **Project articles** (Budhil writes): Overview; Why I made this; Architectural Journal (Evolution through time; Tradeoffs & decisions); UI & App Feel; download and running guide; GitHub link; deployed app link and how to use it.
- **Who I am:** centred content; CV or resume download.
- **Contact:** contact form. Email shows `thijmbud` only and copies the full address (against scrapers), with the original copy symbol and check mark. Never write the full address in this file.
- **Whole site:** version tag and last-updated date; view counts per site and per article, visible only to Budhil (not a UI change, not prototyped).
- **Content backlog** (Budhil writes; placeholders): project `budhilthijm-skills`, thought "How to journal".

## Open questions

None blocking (REQUIREMENTS has no open ones). Undecided, with no O-ids yet:

- Which variant: A, D, E, F or a mix.
- Tags: do visitors only filter by Budhil's tags (as prototyped) or add their own?
- Are dislike counts public or visible only to Budhil?
- The site is static: the contact form, saved likes and private view counts each need something behind them.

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
| `phases/NN-slug/` | One folder per phase: `phase.md` + `tasks/NN-slug.md`. No folders now; phases 01-04 are done and archived to HISTORY |
