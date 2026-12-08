# bt-portfolio: Visual identity

_Last updated: 2026-12-08_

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
2. **Plain text on a solid band.** Content is never boxed in glass or cards. All text, from the hero
   to Contact, sits on one solid sand band (D18). Liquid glass is used **only** for the header pill
   and the Contact me button.
3. **Warm and calm.** Sand, terracotta and golden sunset. No green, no cold greys.
   The background is alive: blobs float on their own and travel as you scroll. Behind the text
   the band calms them, so they show fully only in the margins.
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
| `--blob-terracotta` | `#f07533` | Bright orange (was `#e3b58f`) |
| `--blob-gold` | `#f7b05f` | Apricot gold (was `#f2cf7e`) |
| `--blob-sunset` | `#f9d796` | Pale gold (was `#e8956b`) |
| `--blob-sand` | `#edd3b0` | Pale sand (was `#f0cfa9`) |

**Chosen 2026-12-08 from the round 10 tuner (second pick, read from its hex readout):** 10 blobs
(×2.5 the original 4) at 50% of the M4 size, blurred **65px** at **60% opacity**, with every blob
shifted **−5° hue** and **saturation 1.5** (CSS `filter: blur(65px) hue-rotate(-5deg) saturate(1.5)`).
Blobs 5–10 reuse the four colours in turn. They move in the **updraft** pattern (see
[Motion](#motion)). (A first pick, `BW`: 40%, 13 blobs, blur 15px, opacity 0.45, was replaced.) A grain overlay (SVG `feTurbulence`, 12% opacity, `mix-blend-mode: overlay`) sits on top.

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

- **Family (chosen 2026-12-08, O1):** **Newsreader** for everything (name, headings, body,
  labels, meta, quotes), from prototype **T3** (`../prototypes/src/variants/t-type/type-sets.ts`).
  Name and project titles at weight 500, tracking −0.015em, set 1.1× the sizes below; quotes in
  italic. Fallback `Georgia, serif`. Self-host it (variable font, `opsz` and `wght` axes, roman + italic).
  Round 8 also tried system sans (shipped), Fraunces headings, Inter, Space Grotesk + Inter, mono
  labels, Instrument Serif + Sans and Bricolage + Figtree. A mix of T3 with Bricolage + Figtree for
  Projects (T8) was rejected: the two clashed.
- **Scale:**
  - Name: 48–60px, semibold, tight tracking.
  - Tagline: 20px.
  - Section label: 14px medium in `--ink-muted`.
  - Project title: 18px semibold.
  - Body: 18px at line-height 1.6 (about), 16px (rows).
  - Meta: 14px.
- **Numbers:** `tabular-nums` for dates and periods so they line up.
- **Answered:** A7's serif idea won, taken further: serif throughout (T3).

## Layout

```
┌───────────── glass header pill (sticky, centred, top 16px) ─────────────┐
│  BT   About   Projects   Kind words   Thoughts   Contact                 │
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
- **Band (D18, K4):** a `--bg-top` layer at **50% opacity** behind the whole column, from just above
  the hero to below Contact. It runs 6rem past the container on each side (md+; 0.75rem on phones)
  and fades over 4rem at the sides and 5rem at the top and bottom, so every line of text sits on the
  solid part.
- Each section is a two-column grid, `180px | 1fr`, with a 48px gap and 56px vertical
  padding, separated by a top rule. The label column is `position: sticky; top: 112px`.
- **Below 768px** the label stacks above its content and stops being sticky.
- Section order: About (heading "Who I am", nav link "About") → Projects → Kind words → Thoughts → Contact. Section ids
  match the nav anchors, and the header highlights the section in view (IntersectionObserver).

## Components

| Component | Spec |
| --- | --- |
| **Glass header pill** | **Liquid glass** (see [Liquid glass](#liquid-glass)), capsule-shaped, text `--ink-strong`. The active link gets `rgba(0,0,0,0.10)` and hover `0.05`. (Until 2026-12-08 this was the `.glass` ring-and-sheen component with X/Y-ramp refraction from `../virtual-reality-portfolio`.) |
| **Contact me button** | Directly under the hero's current-focus sentence. Liquid glass capsule, no fill colour, text `--ink-strong` 15px medium, "Contact me →", scrolls smoothly to the Contact section (centred in view). Lifts 2px on hover. |
| **Project row** | Title (links to demo, else repo, with a ↗ glyph) and period aligned right. Summary below in `--ink-soft`, then the tech list in `--ink-muted` joined with " · ". Rows are separated by 10% rules. No cards, images or tags. |
| **Quote** | Plain blockquote in `--ink` at 18px, with the caption "— Name, Role" in `--ink-muted`. |
| **Thought row** | Title link on the left, date on the right (tabular). |
| **Contact** | Three items in a row: **Gmail**, **LinkedIn** and **GitHub** logos (Simple Icons, 28px, in `--ink-strong`), each with its name and handle beside it. Hovering fades in (200ms) a rounded pill in the **glass's colour**: the backdrop blurred 22px, saturate 2.3, brightness 0.87, with white at the glass tint (0.2) on top. No refraction or rim, so it isn't glass. The layer is always composited and only its opacity animates (toggling `backdrop-filter` on hover flickered). |
| **Status line** | The current-focus sentence in `--ink-soft`, 14px. No dot (removed 2026-12-08). |

## Liquid glass

**Closest so far, 2026-12-08** (from the glass lab, `../prototypes` `?variant=GL`, preset "Closest so far";
`SITE_GLASS` and `buildMaps` in `src/variants/glass-lab/glass-lab.tsx`). Modelled on Apple's Liquid
Glass, which *lenses* (bends and concentrates light) rather than scattering it
(WWDC25 "Meet Liquid Glass"), following web recreations (kube.io/blog/liquid-glass-css-svg,
github.com/shuding/liquid-glass):

- **Refraction only in a bezel along the edge**, 22px wide, pointing along the edge normal of the
  shape's outline; the centre is undistorted. Strength follows a convex squircle surface
  (`y = ⁴√(1 − (1 − x)⁴)`) through Snell's law with index **1.15**, peaking at **64px**. The map is
  drawn per element size on a canvas, at screen resolution, and fed to an SVG `feDisplacementMap`
  used as `backdrop-filter: url(#…)` (Chromium only; other browsers get blur only).
- **After the bend, inside the filter:** blur **4px** (D18; was 3px), saturate **0.5**, brightness 1.
- **Body colour:** 100% (D18; was 35%) of a heavily blurred (22px), saturated (×2.3), slightly darkened (×0.87)
  copy of the backdrop is mixed in, so the glass has colour of its own over flat backgrounds.
- **Fill:** white at **20%** (D18; was 4%). **Depth:** 0.1 (a faint light-to-dark top-to-bottom gradient and light gathered
  inside the bezel).
- **Rim highlight:** white, **1.25px**, strength 0.7, only on the **top and bottom** edges (falloff
  exponent 16 against a light from straight above and below), drawn as an overlay so blur can't smear it.
- **Shape:** capsule for the pill and button, corners as superellipses with exponent **2.75**
  (slightly continuous, not a pure circular arc). No drop shadow.

The full settings, as the lab prints them:
`{"profile":"squircle","bezel":22,"refraction":64,"ior":1.15,"blur":4,"saturate":0.5,"brightness":1,"tint":0.2,"tintColor":"white","smoothing":2.75,"specular":0.7,"rimWidth":1.25,"light":"top+bottom","angle":-90,"aberration":0,"shadow":false,"spread":16,"body":1,"bodySat":2.3,"bodyLift":0.87,"depth":0.1}`

## Motion

**Background blobs: updraft** (chosen 2026-12-08, prototype `?variant=PU`). The 10 blobs start
below the fold, spread across the width, and float up the page and out the top, then loop. Each lap
takes 30–55s at ×1; the chosen speed is **×4** (about 7.5–14s a lap). They sway gently sideways and
breathe ±8% in scale. Scrolling **down** speeds the rise up (up to 9× during a fast scroll, quick
to react, easing back over about a second); scrolling **up** runs it backwards so the blobs sink.
No scroll paths. Under reduced motion they stay still.

**Previous: float + scroll**
(chosen 2026-12-07 from prototype **M4**, replaced by updraft;
`../prototypes/src/variants/a-light/a8-blob-motion.tsx`). Each blob's position is the sum of two motions:

- **Float (independent of scroll):** each blob wanders in a loose loop with its own period
  (19–29s), roughly ±12–20vw / ±12–18vh, plus a small second sine for irregularity
  and a ±12% scale breathe.
- **Scroll travel:** each blob follows its own path across the whole page, driven by scroll
  progress `p` (0 at the top, 1 at the bottom). `p` is eased with `smoothstep(p)` and
  smoothed at 0.08 per frame so the blobs glide behind the scroll. Paths cover about 40–60vw / 45–70vh
  over the full page, with a ±15–30% scale change. Scrolling back up reverses them.
- Implemented with one `requestAnimationFrame` loop that writes `transform` on four absolutely
  positioned divs (10 of them since round 10; blur 65px, opacity 0.6). No React re-render per frame.

**Micro-animations (D19, chosen 2026-12-08, prototype `?variant=AN5`).** Transform and opacity only,
150–300ms ease-out; never toggle `backdrop-filter`.

- **Hover:** thought and contact links slide in a `→` (opacity 0→1, −6px→0); the project `↗` nudges.
- **Press:** a ripple from the press point on links and buttons, clipped to the element.
- **Thought rows:** pressing one sinks it 4px and scales it to 0.98, springing back on release. No leftover
  highlight on the title (no mouse-focus outline, selection or tap flash; keyboard focus keeps its ring).
- **Section reveal:** none; sections are simply there.
- **Header indicator:** a small dot under the active nav item that slides between items.
- **Click anywhere:** a thin ring expands from the click point and fades (not on dev panels).
- **Page transitions:** opening a thought reveals it in a circle growing from the upper left. Going back,
  terracotta `#f07533` spills from the upper left over the thought page, then opens to reveal home (~640ms).
- **Reduced motion:** everything is off or instant except colour fades.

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
| 8 | Type: T0 system · T1 Fraunces · T2 Inter · T3 Newsreader · T4 Space Grotesk · T5 mono labels · T6 Instrument · T7 Bricolage + Figtree · T8 T3 × T7 | **T3** for everything. T7 looked good on projects but clashed with T3 (T8). |
| 9–10 | Blob size S1 100% · S2 75% · S3 50%, then B25/B40/B50 and N125–N200, with a live tuner | Tuner pick: 50%, 10 blobs, blur 65px, opacity 0.6, hue −5°, saturation 1.5, brighter orange/gold colours (first pick `BW` replaced). Round 11 tries patterns. |
| 11–17 | Patterns (scatter, corners, edges, diagonal, horizon, ring, grid, rising horizon, updraft, random), contact button and colours, glass lab | **Updraft** ×4, scroll ↓ speeds / ↑ reverses. **Liquid glass** Contact me button, Cream hover on the contact logos. Glass rebuilt from research (17d settings). |
| 18 | Content-block layout (O4) on PU: K0 rail · K1 solid sheets + glass labels · K2 paper sheet + glass side panel · K3 glass frames · K4 solid band · K5 labels inside sheets · K6 K4 + glass contact items | **K4** (D18), tuned to band 0.5, glass tint 0.2, body 1, blur 4. Glass only on the header and Contact me. |
| 19 | Micro-animations (O5): presets AN0 off · AN1 Calm · AN2 Lively · AN3 Glassy · AN4 Playful, a per-category panel; then AN5 with click-anywhere and circle transitions | **AN5** (D19): nudge, ripple, no reveal, sliding dot, ring, circle from the upper left, terracotta spill back, thought sink. |
| Result | A8 sand rail = A2 layout + A7 palette, olive → gold, contrast fixed | **Confirmed** after viewing ("that's the visual identity I want to go for"). This document. |

Rejected variants are kept in `../prototypes/src/variants/_rejected/` as the record.

## Open questions

- **Dark mode?** Not designed yet. A "dusk" version of this palette would follow C3's sky
  (`#4e3f7a` → `#d9877f`).
- **Any more experiential touch?** Partly answered by the M4 blobs, which react to scroll. A scroll-tied
  warm-up of the background colour (morning sand → golden hour, as in C3) is still an option.
- **Tech stack:** assumed to match `../portfolio` (React 19, Vite, Tailwind v4, TypeScript).
  Not confirmed yet.
