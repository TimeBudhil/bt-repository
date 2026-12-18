# bt-portfolio: Visual identity

_Last updated: 2026-12-17_

## Principles

- Function first: a visitor knows who Budhil is and what they've built in under a minute.
- Plain text on one solid band (D18); never boxed in cards. Frosted fill only on the header pill, the Contact me button and the menu sheet (D67).
- Warm and calm: sand, terracotta and golden sunset by day; dusk navy, rose and violet by night (D65). No green, no cold greys.
- A living background: blurred blobs rise in an updraft behind the band, calmed behind text; frozen under reduced motion.
- Readable everywhere: every text token passes WCAG AA (4.5:1) on every background tone, in both themes.

## Tokens

- **Colour, light:** bg `#f4ebdc` → `#efe1cb` → `#ead6bb` (fixed gradient); blobs terracotta `#f07533`, gold `#f7b05f`, sunset `#f9d796`, sand `#edd3b0` (opacity 0.6, blur 65px, hue −5°, saturate 1.5); ink-strong `#3b2a1e`, ink `#4a3a2c`, ink-soft `#6b5442`, ink-muted `#704f3a`, accent `#87492a`, accent-decor `#d9822b` (never text), rule `#3b2a1e` at 15%; nav active/hover black at 10%/5%; spill `#f07533`.
- **Colour, dark (P1a dusk, D65):** bg `#121a33` → `#1f2147` → `#3b2547`; blobs rose `#ff7aa8`, peach `#ffb89a`, violet `#a78bfa`, `#5b2a8a` (opacity 0.42, saturate 1.25, hue 0, screen blend); ink-strong `#f6efe6`, ink `#e2dbd3`, ink-soft `#bdb7cb`, ink-muted `#cdb89e`, accent `#f7c9b0`, accent-decor `#e07aa0`, rule `#f6efe6` at 13%; nav active/hover white at 15%/7%; spill `#c0518f`; glass tint `#4a3a7a`. Min contrast 7.0.
- **Surfaces:** frosted fill (D67) = `--bg-top` at 85% over `blur(28px) saturate(1.2)`, 1px `--rule` border, no refraction or rim; sheet radius 28px, pill and button capsule. Band = `--bg-top` at 50% (40% dark), fading 4rem at the sides and 5rem top and bottom. Grain overlay 12% (10% dark).
- **Type:** Newsreader for everything (self-hosted variable, opsz + wght, roman + italic; fallback Georgia, serif). Sizes (D66): name `4.25rem`, tagline `1.3125rem`, section label `1.1875rem`, title `1.1875rem`, project title `1.3125rem`, body `1.1875rem` at line-height 1.6, row `1.0625rem`, meta `0.9375rem`, contact-me `1rem`. Weights: display 500 with tracking −0.015em (name, project titles), labels 500; quotes italic; `tabular-nums` for dates.
- **Spacing:** base `0.25rem`; section padding `3.5rem`, hero `8rem`, gutter `1.5rem`, rail gap `3rem`, header clear `7rem`; radius pill `9999px`, sheet `28px`.
- **Motion:** transform and opacity only, 150–300ms ease-out (D19: nudge, ripple, sliding nav dot, click ring, circle page transitions with spill back); blobs updraft ×4, scroll down speeds them, scroll up reverses.

## Layout

- Container `56rem`, centred, `1.5rem` gutter; a sticky header pill centred 16px from the top, hiding on scroll down past the hero.
- Hero: name, tagline, status line, Contact me button, ~128px above and below.
- Sections: rail grid `180px | 1fr`, 48px gap, top rule, sticky label at 112px; order About ("Who I am"), Projects, Kind words, Thoughts, Contact.
- Below 768px the label stacks above its content and isn't sticky; below 640px the pill collapses to BT, theme switch and menu icon opening the frosted sheet (D53).
- Pages: main page, `/thoughts/:slug`, `/projects/:slug`, 404 (D54), all on the same band and background.

## How it was picked

- Light look: rounds 1–19 in `../prototypes` (`?variant=` switcher): A8 sand rail (A2 layout + A7 palette), T3 Newsreader (D15), updraft blobs, K4 band (D18), AN5 motion (D19). Full record in HISTORY.
- Dark palette, sizes and frosted fill: round D60 in `../prototypes/d60-dark-type-glass`, pick `?theme=dark&palette=P1a&font=F1&size=S1&sheet=G2&label=L4&pill=H2`; D65, D66, D67 (HISTORY 2026-12-17).
