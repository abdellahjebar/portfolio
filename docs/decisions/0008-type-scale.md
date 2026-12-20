# 0008. Type scale: fluid major third, calm titles

- Status: Proposed
- Date: 2026-12-20
- Category: design
- Revisit when: real pages show a level is missing or unused, when the navigation is decided ([#21](https://github.com/abdellahjebar/portfolio/issues/21)), or if a stricter reading of WCAG 1.4.4 becomes the rule

## Context

Decision [0007](0007-base-unit.md) fixed the reading text at 18 px on a 28 px line, on a 4 px unit, for screens from 320 to 1440 px. This decision sets every other text size: titles, the introduction under the main title, and the small text of the data layer.

Two earlier decisions are confirmed here:

- [0004](0004-typography-roles.md) set Satoshi 500 for titles and left their sizes provisional.
- [0003](0003-icons.md) pairs 16 px icons with small text and 20 px icons and above with larger text.

The test page used before this decision had thirteen different sizes, chosen one by one, and title sizes bounded in pixels, which do not follow the reader's own text setting.

## Options considered

All sizes are computed from the 18 px reading text. Sizes of the main title, in pixels:

| Option | 390 px | 768 px | 1024 px | 1440 px |
|---|---|---|---|---|
| **A.** Fixed, ratio 1.25 | 44 | 44 | 44 | 44 |
| **B.** Fluid, ratio 1.2 at 320 px rising to 1.333 at 1440 px | 39 | 45 | 50 | 57 |
| **B′.** Fluid, ratio 1.2 at 320 px rising to 1.25 at 1440 px | 38 | 40 | 41 | 44 |

- **A** gives one size per level on every screen. On a phone the main title takes three full lines and fills the first screen.
- **B** and **B′** are identical on a phone. They differ only in how much titles grow on wider screens. With B the main title is about three times the reading text on a wide screen, like a magazine cover; with B′ about two and a half times, calmer and closer to a well-set document.
- **A ratio of 1.333 or more, fixed**, was set aside early: too large on a phone.
- **A scale tuned by hand for each role**, as in Material Design, was set aside: it gives no rule to derive a new size from.

Small text was compared at its current six sizes (11 to 17 px) against two sizes.

All options were rendered on the test page at 320, 390 (2×) and 1440 px. Screenshots are in [`assets/0008`](assets/0008/). They show the test page as it is, with provisional texts: its layout and sections are not decisions.

## Constraints (pass or fail)

The shared constraints of [#10](https://github.com/abdellahjebar/portfolio/issues/10): WCAG 1.4.4, 1.4.10, 1.4.12 and 2.5.8. A fluid size keeps its maximum at most 2.5 times its minimum, the condition under which fluid text still reaches 200 % with browser zoom.

## Criteria, in order of importance

1. A clear hierarchy that fits the identity, on a phone as on a wide screen.
2. Derived from the base unit and the reading size.
3. Few levels.
4. Expressible as design tokens.

## Decision

**B′: a fluid major third.** The ratio between levels is 1.2 on a 320 px screen and rises to 1.25 (a major third) at 1440 px. Sizes are in `rem`, interpolated with `clamp()` between 320 and 1440 px, and stop growing above 1440 px.

| Level | Use | 320 px | 1440 px | Max / min |
|---|---|---|---|---|
| 4 | Main title of a page | 37.3 px | 43.9 px | 1.18 |
| 3 | Announcement, in Zodiak | 31.1 px | 35.2 px | 1.13 |
| 2 | Section title, quotation | 25.9 px | 28.1 px | 1.09 |
| 1 | Small title, introduction under the main title | 21.6 px | 22.5 px | 1.04 |
| 0 | Reading text (0007) | 18 px | 18 px | — |
| Data | Numbers, dates, navigation, buttons, chips, in Geist Mono | 14 px | 14 px | — |
| Label | Eyebrows and captions, uppercase with letter spacing | 12 px | 12 px | — |

The tokens:

```css
--step-4: clamp(2.3328rem, 2.2146rem + 0.5911vw, 2.7466rem);
--step-3: clamp(1.9440rem, 1.8716rem + 0.3618vw, 2.1973rem);
--step-2: clamp(1.6200rem, 1.5806rem + 0.1969vw, 1.7578rem);
--step-1: clamp(1.3500rem, 1.3339rem + 0.0804vw, 1.4062rem);
--step-0: 1.125rem;
--data:   0.875rem;
--label:  0.75rem;
```

Why B′ rather than B:

- **It matches the rest of the identity.** Sharp corners, hairlines, a single accent, light weights: the system is built on restraint. A 57 px title would be the only element raising its voice.
- **The hierarchy comes from more than size.** Space, weight and the change of family between text (Satoshi) and data (Geist Mono) already separate the levels.
- **It is the more regular scale.** A major third is one of the most common, evenly spaced ratios.
- **It is safer with zoom.** Its titles grow less, so they lose less when zoom narrows the page.

B was the stronger editorial option and remains a valid alternative if real pages lack contrast between title and text.

## Consequences

- **Thirteen sizes become seven.** No other size is used without a new record.
- **Title line heights** follow 0007: about 1.1 times the size, rounded up to the next multiple of 4 px. Large titles use a slightly negative letter spacing, as set on the test page; the exact values are tuned with real pages.
- **The introduction under the main title is level 1**, 21.6 to 22.5 px: one gentle step between the title and the reading text.
- **Zoom, honestly stated.** Reading text, data and labels are fixed in `rem` and double exactly at 200 %. Fluid titles reach 1.8 to 1.95 times their size at 200 % zoom on a 1280 px window, and pass twice from 300 %, because zoom narrows the page and fluid titles move back towards their phone size. This passes WCAG 1.4.4 as commonly read (text can reach 200 % with browser zoom, which goes to 500 %), but not the strictest reading, which asks for twice at exactly 200 %. Any title smaller on a phone than on a desktop behaves this way. The reader's own text-size setting works fully, since every bound is in `rem`.
- **The navigation must be able to wrap.** At 320 px (or 1280 px zoomed to 400 %), the test page's navigation at 14 px overflows its last item, a WCAG 1.4.10 failure. The navigation itself is decided in [#21](https://github.com/abdellahjebar/portfolio/issues/21); whatever it becomes, it must fit at 320 px.
- **Icons:** 16 px icons go with data and labels, 20 px icons with reading text and level 1, as in [0003](0003-icons.md).
- **Small text is at the edge of current practice.** 14 px is the common floor for text people need to read; 12 px is kept for non-essential labels only, set uppercase with letter spacing and in the muted ink, at 8.31:1 on Papier clair and 8.32:1 in the dark theme.

## Sources

- [Addressing accessibility concerns with using fluid type (Smashing Magazine, Maxwell Barvian, 2023)](https://smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type)
- [Type visual (OddBird, 2025)](https://oddbird.net/2025/08/26/type-visual)
- [Responsive type and zoom (Adrian Roselli)](https://adrianroselli.com/2019/12/responsive-type-and-zoom.html)
- [Understanding SC 1.4.4 Resize Text (W3C)](https://www.w3.org/WAI/WCAG21/Understanding/resize-text)
- [Responsive modular scale (Zell Liew)](https://zellwk.com/blog/responsive-modular-scale/)
- [A responsive guide to type sizing (Cloud Four)](https://cloudfour.com/thinks/responsive-guide-to-type-sizing/)
- [Fluid type scale calculator (Utopia)](https://utopia.fyi/type/)
- [Type scale (GOV.UK Design System)](https://design-system.service.gov.uk/styles/type-scale)
- [Typographic scales (spec.fm)](https://spec.fm/specifics/type-scale)
- [Fonts (WebAIM)](https://webaim.org/techniques/fonts/)
