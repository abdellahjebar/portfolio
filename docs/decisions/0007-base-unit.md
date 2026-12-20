# 0007. Base unit and rhythm: 4 px, 18 on 28, from 320 to 1440 px

- Status: Accepted
- Date: 2026-12-20
- Category: design
- Revisit when: the type scale ([#18](https://github.com/abdellahjebar/portfolio/issues/18)) or the spacing scale ([#19](https://github.com/abdellahjebar/portfolio/issues/19)) shows that a value cannot derive from this unit, or when real pages are tested on real phones

## Context

The page structure is split into five decisions taken in order of dependency ([#10](https://github.com/abdellahjebar/portfolio/issues/10)). This is the first: every size, space and column after it derives from the values chosen here.

Four things are decided together, because each depends on the others:

- the unit every value is a multiple of;
- the size and line height of the reading text, which set the vertical rhythm;
- whether sizes are fixed or grow with the screen;
- the range of screen widths the system is designed for.

The reading text is Satoshi at weight 350, 370 in the dark theme ([0004](0004-typography-roles.md), [0006](0006-dark-theme.md)). Two facts about Satoshi, measured from the font file, weigh on the size:

- **Its x-height is low:** 0.50 em, against 0.53 for Geist and 0.52 for Zodiak. At 18 px a lowercase x is 9 px high, so 18 px Satoshi looks about as large as 17 px Geist.
- **It is set light.** A light weight with a small x-height reads smaller than its nominal size.

## Options considered

**Reading size and line height**

| Option | Unit | Characters per line at 320 / 390 px | Notes |
|---|---|---|---|
| 16 px on 24 px | 4 or 8 px | 42 / 51 | The common 8-point system. With Satoshi light, dense and small on a phone. |
| 18 px on 27 px | 4.5 or 9 px | 37 / 45 | Ratio exactly 1.5, but the unit is awkward and does not divide the screen evenly. |
| 18 px on 28 px | 4 px (28 = 7 × 4) | 37 / 45 | Ratio 1.56. |
| 20 px on 32 px | 4 or 8 px | 33 / 41 | Large on a phone; in landscape only about four lines fit on screen. |
| 16 px on phones, 18 px above | 4 px | 42 / 51 | More characters per line on phones, but two rhythms to keep in step. |

Characters per line are computed from Satoshi's average letter width at weight 350, with page margins of 16 to 20 px.

**Fixed or fluid**

- **Fixed reading size** on every screen, in `rem` so that it follows the reader's own text setting.
- **Fluid reading size**, growing with the screen through `clamp()`. web.dev favours fluid type, bounded and mixing `rem` with `vw`. But a size that depends on the screen width can stop text from reaching 200 % when zoomed, a WCAG 1.4.4 failure (F94), and must be tested in several browsers and widths.

**Viewport range**

- **Minimum 320 px**, the width WCAG 1.4.10 requires content to reflow at.
- **Maximum** where sizes stop growing: 1240 and 1440 px are the values used in Utopia's examples. They are conventions, not a rule.

All options were rendered on the test page, side by side on a 390 px phone screen at 3× density, in landscape, and at 1440 px. Screenshots are in [`assets/0007`](assets/0007/). They show the test page as it is, with provisional texts: its layout and sections are not decisions.

## Constraints (pass or fail)

The shared constraints of [#10](https://github.com/abdellahjebar/portfolio/issues/10): WCAG 1.4.4, 1.4.10, 1.4.12 and 2.5.8. Reading text is never below 16 px.

## Criteria, in order of importance

1. Comfortable reading with the decided typeface and weights, from 320 px to 2560 px.
2. A single unit that every value derives from.
3. No fixed heights: sizes in `rem`, a rhythm that survives the reader's own text settings.
4. Simple to apply and to check.

## Decision

- **Unit: 4 px** (`0.25rem`). Every size, space and line height is a multiple of it.
- **Reading text: 18 px on a 28 px line** (`1.125rem` on `1.75rem`), the same on every screen. The vertical rhythm is 28 px, seven units.
- **Fixed, not fluid**, for the reading text. Fluid sizes are left to titles and large spaces, decided in [#18](https://github.com/abdellahjebar/portfolio/issues/18) and [#19](https://github.com/abdellahjebar/portfolio/issues/19) with a zoom test.
- **Viewport range: 320 to 1440 px.** Fluid values, where there are any, stop growing at 1440 px. The maximum width of the page itself is decided with the grid ([#20](https://github.com/abdellahjebar/portfolio/issues/20)).

Why 18 on 28:

- **It reads best on a phone.** 16 px Satoshi light looks small and dense; 20 px fills a phone screen with two sentences and costs too much height in landscape.
- **It matches the research.** Rello et al. (CHI 2016) found readability highest from 18 points up; practitioners place body text between 16 and 22 px.
- **The line height passes the strictest level.** 28 / 18 = 1.56, above the 1.5 of WCAG 1.4.8 (AAA).
- **One rhythm for every screen.** A single value keeps the grid exact and removes a source of mistakes.
- **No zoom risk.** A fixed size in `rem` always scales with zoom and with the reader's text setting.

## Consequences

- **Line heights of titles** are rounded up to the next multiple of 4 px with CSS `round(up, …)`, so that every line sits on the unit.
- **Small text** such as labels and data uses a 20 px line (five units).
- **Lines are shorter on small phones**, 37 to 45 characters, below the usual 45 to 75. This is accepted: it is the price of a comfortable size with a light, small-eyed face.
- **Trimming the space above and below text** (`text-box-trim`) is used as an enhancement only: the layout stays correct where it is not supported.
- **The spacing scale, type scale and grid** must derive from the 4 px unit and the 28 px rhythm. If one of them cannot, this record is revisited.
- **The reader's own settings win:** if a reader increases text size or spacing (WCAG 1.4.12), nothing is clipped, because no height is fixed.

## Sources

- [Childish font sizes (Cloud Four), citing Rello, Pielot and Marcos, CHI 2016](https://cloudfour.com/thinks/childish-font-sizes/)
- [16 pixels font size for body copy (Smashing Magazine)](https://smashingmagazine.com/2011/10/16-pixels-body-copy-anything-less-costly-mistake/)
- [Understanding SC 1.4.8 Visual Presentation (W3C)](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation)
- [Technique C21: specifying line spacing in CSS (W3C)](https://www.w3.org/WAI/WCAG21/Techniques/css/C21)
- [Understanding SC 1.4.12 Text Spacing (W3C)](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing)
- [Understanding SC 1.4.10 Reflow (W3C)](https://www.w3.org/WAI/WCAG22/Understanding/reflow)
- [Responsive type and zoom (Adrian Roselli)](https://adrianroselli.com/2019/12/responsive-type-and-zoom.html)
- [Responsive and fluid typography with Baseline CSS features (web.dev)](https://web.dev/articles/baseline-in-action-fluid-type)
- [Goodbye 8 point grid, hello 4 point grid (UX Collective)](https://uxdesign.cc/goodbye-8-point-grid-hello-4-point-grid-1aa7f2159051)
- [Clamp (Utopia)](https://utopia.fyi/blog/clamp/)
