# 02: Tokens and page canvas

**What to build:** Put every colour, type size and spacing value from VISUAL-IDENTITY into one tokens file as CSS custom properties mapped into Tailwind `@theme` (D6), with the default theme on `:root` and an override hook for `[data-theme=…]` blocks. Apply the fixed sand gradient background and the system sans stack (D15). Add a Vitest test that scans the source for colour literals outside the tokens file, and a contrast test over every text token on the three background tones.

**Blocked by:** 01

**Covers:** R4.1, R4.2, N2.1

**Status:** `🔵` built, not verified (branch `phase/01-local-deployment`)

- [ ] The page shows the fixed sand gradient and system sans text, styled only through token-backed utilities
- [x] R4.1's criterion holds: the colour-literal scan passes, and fails when a hex colour is added to a component
- [ ] R4.2's criterion holds: a test `[data-theme]` token block set on the root recolours the page with no component edits
- [x] N2.1's criterion holds: the contrast test passes for every text token on `--bg-top`, `--bg-mid` and `--bg-bottom`

_Unverified:_ Item 1 (sand gradient and system sans on the rendered page) needs a by-hand browser check; the build emits the gradient CSS but looks can't be confirmed by curl.
_Unverified:_ Item 3 (a test `[data-theme]` block recolouring the page) needs a by-hand browser check; a test only confirms every `@theme` colour maps through `var()`, so an override propagates.
