# 04: Rail layout and About section

**What to build:** Build the rail every section sits in: a two-column grid with the section label sticky on the left and content on the right, a top rule between sections, stacking below 768px with the label no longer sticky (VISUAL-IDENTITY layout). Render the About section in it: bio paragraphs and the Languages / Frameworks / Tools list from the profile.

**Blocked by:** 02, 03

**Covers:** R5.3, R6.1

**Status:** `🔵` built, not verified (branch `phase/01-local-deployment`)

- [ ] R5.3's criterion holds: at 1280px the label is pinned while About scrolls; at 375px it stacks above the content and scrolls away
- [x] R6.1's criterion holds: About shows the profile's bio paragraphs and three skill columns
- [x] Every section block from the registry renders inside the rail with its label as the section heading

_Unverified:_ R5.3 (pinned label at 1280px, stacked and scrolling away at 375px) needs a real browser; headless runs are off. Only the markup classes (`md:sticky`, `md:grid-cols-[var(--size-rail)_1fr]`, no unprefixed `sticky`) are tested.
