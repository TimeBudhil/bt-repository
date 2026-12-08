# 05: Contact logo items

**What to build:** Contact becomes three items in a row (Gmail, LinkedIn, GitHub), each a 28px Simple Icons logo, inline SVG in the contact feature, coloured `--ink-strong`, with its name and handle beside it (D28). The sentence builder is replaced by an item list built from the contact content; a blank value drops its item. Hovering an item fades in (200ms) a rounded pill in the glass's colour as an always-composited layer whose opacity alone animates; `backdrop-filter` is never toggled.

**Blocked by:** None (can start immediately)

**Covers:** R6.5, R12.4

**Status:** `✅` verified (branch `phase/02-refinement`)

- [x] R6.5's criterion holds: Vitest renders three items from the contact content, and a blank GitHub value renders no GitHub item
- [x] External items open in a new tab and keep their screen-reader "opens in a new tab" text
- [x] R12.4's criterion holds: moving the mouse on and off an item repeatedly shows no flicker
- [x] At 375px the items wrap without horizontal scroll (N3.2)
- [x] `npm run check` passes
