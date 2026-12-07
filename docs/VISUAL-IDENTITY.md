# bt-portfolio: Visual identity

**Decided 2026-12-06** after three rounds of prototypes (see [How it was picked](#how-it-was-picked)).
**Confirmed 2026-12-07:** the user viewed prototype A8 and chose it as the visual identity.

> **In one line:** a clean, function-first single-page site. A floating liquid-glass
> header pill sits over a warm sand/golden-sunset page. The content is plain text in
> A2's "rail" layout: a sticky section label on the left and simple content on the right.

- **Layout** comes from prototype **A2 · Linen rail**.
- **Colour** comes from prototype **A7 · Sand timeline**, with its olive tone replaced by golden yellow.
- **Header** is the liquid-glass pill from round 1 (originally from `virtual-reality-portfolio`).
- **Reference build:** prototype **A8 · Sand rail** (`../prototypes/src/variants/a-light/a8-sand-rail.tsx`).

## Principles

1. **Function first.** A visitor should understand who Budhil is and what they've built
   in under a minute. Nothing makes them work to read.
2. **Plain text on the page.** Content is never boxed in glass or cards. Glass is used only
   for the header, the one piece of chrome.
3. **Warm and calm.** Sand, terracotta and golden sunset. No green, no cold greys.
   The background is alive: blobs float on their own and travel as you scroll. It's always
   behind the text, never competing with it.
4. **Readable everywhere.** Every text colour passes WCAG AA (4.5:1) on every background tone.

## Palette

### Page background

| Token | Hex | Use |
| --- | --- | --- |
| `--bg-top` | `#f4ebdc` | Page gradient, top |
| `--bg-mid` | `#efe1cb` | Page gradient, 60% |
| `--bg-bottom` | `#ead6bb` | Page gradient, bottom |

`background: linear-gradient(180deg, #f4ebdc 0%, #efe1cb 60%, #ead6bb 100%)`, fixed.

### Drifting colour blobs (decorative only, never behind small text at full strength)

| Token | Hex | Feel |
| --- | --- | --- |
| `--blob-terracotta` | `#e3b58f` | Soft terracotta / peach |
| `--blob-gold` | `#f2cf7e` | Light golden yellow (replaces A7's olive `#c9c79f`) |
| `--blob-sunset` | `#e8956b` | Sunset orange |
| `--blob-sand` | `#f0cfa9` | Pale sand |

Each blob is blurred 80px at 70% opacity and drifts on a 26s loop. A grain overlay
(SVG `feTurbulence`, 12% opacity, `mix-blend-mode: overlay`) sits on top.

### Text

| Token | Hex | Use | Contrast on lightest / darkest bg |
| --- | --- | --- | --- |
| `--ink-strong` | `#3b2a1e` | Name, headings, project titles | 11.6 / 9.7 |
| `--ink` | `#4a3a2c` | Body text | 9.2 / 7.7 |
| `--ink-soft` | `#6b5442` | Secondary text (summaries, captions) | 6.0 / 5.0 |
| `--ink-muted` | `#704f3a` | Labels, dates, tech lists | 6.2 / 5.2 |
| `--accent` | `#87492a` | Links, hover states, small accent text | 5.9 / 4.9 |
| `--accent-decor` | `#d9822b` | Decorative only (status dot, timeline nodes). Never text | n/a |
| `--rule` | `#3b2a1e` at 15% | Section dividers | n/a |

**Changed from A7:** A7's muted brown `#8a6a52` and terracotta `#a0603a` only reached
3.5:1 on the darker sand, so they were darkened to `#704f3a` and `#87492a`.

## Typography

- **Family:** system sans (`ui-sans-serif, system-ui, -apple-system, 'Segoe UI'`), as in A2.
  The first portfolio's Inter is fine as the webfont choice.
- **Scale:**
  - Name: 48–60px, semibold, tight tracking.
  - Tagline: 20px.
  - Section label: 14px medium in `--ink-muted`.
  - Project title: 18px semibold.
  - Body: 18px at line-height 1.6 (about), 16px (rows).
  - Meta: 14px.
- **Numbers:** `tabular-nums` for dates and periods so they line up.
- **Open question:** A7 used a serif for the name and headings. See [Open questions](#open-questions).

## Layout

```
┌───────────── glass header pill (sticky, centred, top 16px) ─────────────┐
│  BT   Who I am   Projects   Kind words   Thoughts   Contact             │
└──────────────────────────────────────────────────────────────────────────┘

  Budhil Thijm                                   ← hero, ~128px top/bottom padding
  Tagline in one line.
  ● Current focus status line

  ───────────────────────────────────────────────  ← 1px rule, --rule
  Who I am     │ Bio paragraphs…
  (sticky)     │ Languages · Frameworks · Tools (3-col definition list)
  ───────────────────────────────────────────────
  Projects     │ Title ↗                               2025-02 – now
  (sticky)     │ Summary…
               │ React · TypeScript · Tailwind
               │ ── divider ──
               │ …
  ───────────────────────────────────────────────
  Kind words   │ “Quote.”  — Name, Role
  Thoughts     │ Title ........................ date
  Contact      │ One sentence with the email, LinkedIn, GitHub links
```

- Container `max-width: 56rem` (Tailwind `max-w-4xl`), 24px side gutter.
- Each section is a two-column grid, `180px | 1fr`, with a 48px gap and 56px vertical
  padding, separated by a top rule. The label column is `position: sticky; top: 112px`.
- **Below 768px** the label stacks above its content and stops being sticky.
- Section order: About (labelled "Who I am") → Projects → Kind words → Thoughts → Contact. Section ids
  match the nav anchors, and the header highlights the section in view (IntersectionObserver).

## Components

| Component | Spec |
| --- | --- |
| **Glass header pill** | The `.glass` component (gradient ring, top-left sheen, Chrome-only SVG edge refraction, blur fallback) in its **dark** tone: `--glass-bright: 1.06`, `--glass-tint-a: 0.25`, text `--ink-strong`. The active link gets `rgba(0,0,0,0.10)` and hover `0.05`. Source: `../prototypes/src/variants/shared/glass-header.tsx` and `../virtual-reality-portfolio` branch `phase/01-headset-portfolio` (`src/index.css`, `glass-filter.tsx`). |
| **Project row** | Title (links to demo, else repo, with a ↗ glyph) and period aligned right. Summary below in `--ink-soft`, then the tech list in `--ink-muted` joined with " · ". Rows are separated by 10% rules. No cards, images or tags. |
| **Quote** | Plain blockquote in `--ink` at 18px, with the caption "— Name, Role" in `--ink-muted`. |
| **Thought row** | Title link on the left, date on the right (tabular). |
| **Contact** | One sentence with inline underlined links, not a button grid. |
| **Status line** | 8px `--accent-decor` dot plus the current-focus sentence in `--ink-soft`. |

## Motion

**Background blobs: float + scroll** (chosen 2026-12-07 from prototype **M4**,
`../prototypes/src/variants/a-light/a8-blob-motion.tsx`). Each blob's position is the sum of two motions:

- **Float (independent of scroll):** each blob wanders in a loose loop with its own period
  (19–29s), roughly ±12–20vw / ±12–18vh, plus a small second sine for irregularity
  and a ±12% scale breathe.
- **Scroll travel:** each blob follows its own path across the whole page, driven by scroll
  progress `p` (0 at the top, 1 at the bottom). `p` is eased with `smoothstep(p)` and
  smoothed at 0.08 per frame so the blobs glide behind the scroll. Paths cover about 40–60vw / 45–70vh
  over the full page, with a ±15–30% scale change. Scrolling back up reverses them.
- Implemented with one `requestAnimationFrame` loop that writes `transform` on four absolutely
  positioned divs (blur 80px, opacity 0.7). No React re-render per frame.

Rest of the motion:
- Links and buttons transition colour over 150ms. Smooth scrolling for anchor links.
- Under `prefers-reduced-motion: reduce`: the float stops and smooth scroll turns off.
  (The M4 prototype still lets blobs follow scroll in this mode. Decide whether to freeze them fully when building.)

## How it was picked

Prototypes live in `../prototypes/` (one Vite app, `?variant=` switcher). All of them use the same placeholder content.

| Round | Shown | Verdict |
| --- | --- | --- |
| 1 | A liquid glass SPA · B tiny-world village · C horizontal landscape journey · D constellation graph | Kept A's **header**, but wanted plain text instead of glass blocks and more matched colours. B and D were rejected. C should be more vertical, with normal sticky blocks. |
| 2 | A1 dusk editorial · A2 linen rail · A3 deep index · A4 sky résumé · C1 vertical descent | **A2 and A4** were best. C1 was good but visually messy. Round-1 A was dropped. |
| 3 | A5 sky rail · A6 blush column · A7 sand timeline · C2 descent cleaned up · C3 day-to-night | **A2 best for layout** (and overall). The green × orange pairing wasn't liked. **A7 had the colour scheme** (warm sand, golden sunset). |
| 4 | Blob motion on A8: M1 static · M2 scroll · M3 float · M4 float + scroll | **M4** chosen. |
| Result | A8 sand rail = A2 layout + A7 palette, olive → gold, contrast fixed | **Confirmed** after viewing ("that's the visual identity I want to go for"). This document. |

Rejected variants are kept in `../prototypes/src/variants/_rejected/` as the record.

## Open questions

- **Headings: sans (A2) or serif (A7)?** The default is sans. Try A7's serif for the name and
  section titles if the page feels too plain.
- **Dark mode?** Not designed yet. A "dusk" version of this palette would follow C3's sky
  (`#4e3f7a` → `#d9877f`).
- **Any more experiential touch?** Partly answered by the M4 blobs, which react to scroll. A scroll-tied
  warm-up of the background colour (morning sand → golden hour, as in C3) is still an option.
- **Tech stack:** assumed to match `../portfolio` (React 19, Vite, Tailwind v4, TypeScript).
  Not confirmed yet.
