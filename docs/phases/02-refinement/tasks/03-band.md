# 03: Band

**What to build:** A shared Band component puts a `--bg-top` layer at 50% behind the main page's Hero and every section through Contact (D18). It runs 8rem past the container on md+ (0.75rem on phones) and fades over 4rem at the sides and 5rem at top and bottom. Thought pages and the 404 don't use it (D29). The Status line loses its accent dot (VISUAL-IDENTITY Components).

**Blocked by:** None (can start immediately)

**Covers:** R12.1

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [ ] R12.1's criterion holds: at 1280px and 375px every line of text sits on the solid part of the Band
- [x] A thought page and the 404 render with no Band
- [x] The Band's opacity and fade sizes are tokens (D6)
- [x] The Status line renders with no dot; the hero smoke test is updated and passes
- [ ] No horizontal scroll at 360px (N3.2); `npm run check` passes

_Unverified:_ R12.1 at 1280px and 375px, and no horizontal scroll at 360px (N3.2): the two allowed headless runs produced no measurement (the Chrome `--dump-dom` run of a measuring page never filled in its result), so the layout was not measured. `npm run check` passes, but the item also needs the 360px scroll check, so it stays unticked.
