# 12: Project previews


**What to build:** Show a project's preview image, named in its `project.ts`. From 640px on pointer devices it fades in at the mouse pointer on hover in 200ms and follows the mouse while over the row, kept fully inside the viewport, and shows beside the row on keyboard focus (amended 2026-12-17), with no fade under reduced motion. Below 640px or on touch-only devices it shows inline as a small thumbnail (D59). A project with no preview shows nothing.

**Blocked by:** 11

**Covers:** R16.1, R16.2

**Status:** `✅` verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] Render test: a row with a preview names it and a row without one renders nothing extra
- [x] Pure test: the preview position follows the pointer with an offset and is clamped inside the viewport
- [x] R16.1's criterion holds: hover shows the preview at the pointer and it follows the mouse, Tab focus shows it beside the row, it stays on screen near the edges, and reduced motion shows it without a fade (manual)
- [x] R16.2's criterion holds: at 375px each row with a preview shows the thumbnail with no hover (manual)
- [x] npm run check passes

_Checked:_ by Budhil on 2026-12-17: hover follows the pointer, Tab shows it, reduced motion shows it without a fade; R16.2 thumbnail confirmed on iPhone.
