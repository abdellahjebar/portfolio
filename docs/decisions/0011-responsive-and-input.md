# 0011. Screens and input: two widths, visible navigation, 44 px targets

- Status: Accepted, amended by [0022](0022-header-and-phone-menu.md) (a menu button under 40 rem)
- Date: 2026-12-20
- Category: design
- Revisit when: the navigation gains more than five entries, a component needs a breakpoint of its own that the rules below do not cover, or tests on a real device contradict the screenshots

## Context

Decisions [0007](0007-base-unit.md) to [0010](0010-grid-layout.md) set the unit, the type scale, the spacing and the grid. Decision 0010 left two points open: the breakpoints of 640 and 1280 px were provisional, and the navigation was to be decided here. This decision sets how the page adapts to every width and height, and to finger, mouse and keyboard.

The test page used before this decision had:

- three unrelated breakpoints (820 px, 768 px and a height of 480 px);
- a navigation that could not wrap: at 320 px its last link broke onto two lines and the page overflowed sideways by 8 px, a WCAG 1.4.10 failure;
- hover effects applied to touch screens too, where they stay on after a tap;
- two interactive elements under 44 px high: the name at the top (22 px) and the skip link (38 px).

## Options considered

Breakpoints:

| Option | Principle |
|---|---|
| **R1.** By device (phone, tablet, desktop) | A list of devices |
| **R2.** Ranges in `rem`, placed where the content breaks | Two widths and one height |
| **R3.** No breakpoints | Intrinsic layouts only; incompatible with the column grid of 0010 |

Navigation on small screens:

| Option | Principle |
|---|---|
| **N1.** Always visible, wrapping to two rows when it does not fit | No link hidden |
| **N2.** A strip that scrolls sideways | The last link is partly hidden |
| **N3.** A menu button | All links hidden behind a button |

- **R1** was set aside: devices change every year; content breaks at widths of its own.
- **R3** was set aside: the grid of 0010 changes its column count, which needs breakpoints.
- **N3** was set aside: hiding the navigation nearly halves how often people find it (Nielsen Norman Group), and with four links there is room to show them.
- **N1** and **N2** were rendered on the test page next to the previous navigation at 320, 360 and 390 px and in landscape at 844 × 390 px. Both breakpoints were rendered one pixel before and after. A check outlined every target under 44 px and measured sideways overflow. Screenshots are in [`assets/0011`](assets/0011/). They show the test page as it is, with provisional texts: its sections and texts are not decisions.

What the comparison showed:

- **N1** shows all four links at every width: on one row from 360 px, on two rows of two at 320 px, with no overflow.
- **N2** has no overflow either, but hides part of the last link at 320 and 360 px.
- **Both breakpoints** change the column count without changing the look of the page.

## Constraints (pass or fail)

The shared constraints of [#10](https://github.com/abdellahjebar/portfolio/issues/10): WCAG 1.4.4, 1.4.10, 1.4.12 and 2.5.8. Also WCAG 1.3.4 (no locked orientation) and 2.4.11 (focus not hidden by content).

## Criteria, in order of importance

1. Works on every width and height, not on a list of devices.
2. As comfortable by finger as by mouse.
3. Few breakpoints.
4. Components that stay correct wherever they are placed.
5. Simple to test.

## Decision

**R2, N1 and 44 px targets.**

### Breakpoints

| Breakpoint | Value | What changes |
|---|---|---|
| Width | 40 rem (640 px) | 4 to 8 columns |
| Width | 80 rem (1280 px) | 8 to 12 columns |
| Height | 30 rem (480 px) | Section space held at 56 px (0009); anything sticky is released |

- **Breakpoints are written in `rem`**, so they follow the reader's text-size setting; breakpoints in `px` do not.
- **At 400 % zoom on a 1280 px window**, the page is 320 CSS pixels wide and takes its phone layout, as WCAG 1.4.10 requires.
- **Media queries set the page, container queries set the components.** The column count follows the screen; a component's inner layout follows the width it is given. First case: a data panel goes under its text when it has less than 22 rem.
- **No other breakpoint** is added without a new record.

### Navigation

- **Always visible.** All entries stay on screen at every width; no menu button.
- **It wraps instead of overflowing.** On one row when it fits, otherwise on two rows of equal columns.
- **Its limit is five entries.** Beyond that, this decision is revisited.

### Targets

- **Every interactive element is at least 44 px high**, by finger and by mouse alike, except links inside a sentence, which keep the 28 px line (WCAG 2.5.8 exempts them). 44 px is eleven units of 4 px and goes beyond the 24 px minimum of WCAG 2.5.8.
- **Adjacent targets are at least 8 px apart** (`--space-2`).
- **The visible shape may be smaller than the target**: padding enlarges the target, not the drawing.
- **To fix on the real pages:** the name at the top and the skip link reach 44 px.

### Input

- **Hover is an enhancement only**, inside `@media (hover: hover) and (pointer: fine)`. No information or action depends on it.
- **Keyboard focus is always visible**: a 2 px outline in the ink colour, offset by 3 px.

### Screen height and orientation

- **The header is not sticky.** If a sticky element is added later, it is released below 30 rem of height (WCAG technique C34), and `scroll-padding-top` keeps the focused element visible (WCAG 2.4.11). [0017](0017-navigation.md) makes the header sticky under these conditions.
- **Full-height areas use `svh`**, the height with the browser toolbars shown, so they do not jump while scrolling. `dvh` only for an element that must follow the toolbars; `vh` never.
- **Orientation is never locked** (WCAG 1.3.4).

## Consequences

- **Three breakpoints in all**, two widths and one height, replace the three unrelated ones of the test page.
- **The breakpoints of 0010 are confirmed.**
- **The navigation stays short.** A sixth entry needs a new record; a menu button is the last resort, labelled "Menu" in words.
- **Tests on every width of [#10](https://github.com/abdellahjebar/portfolio/issues/10)** include a check that no target is under 44 px and that the page never scrolls sideways. These checks are automated when the pages are built.
- **A real phone is still needed** for the notch margins of 0010 and the toolbar behaviour of `svh`.

## Sources

- [Layout and responsive (GitHub Primer)](https://primer.style/foundations/layout)
- [7 habits of highly effective media queries (Brad Frost)](https://bradfrost.com/blog/post/7-habits-of-highly-effective-media-queries/)
- [Designing for breakpoints (Stephen Hay, A List Apart)](https://alistapart.com/article/designing-for-breakpoints)
- [Use window size classes (Android Developers)](https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes)
- [Media query units (Zell Liew)](https://zellwk.com/blog/media-query-units/)
- [Hamburger menus and hidden navigation hurt UX metrics (Nielsen Norman Group)](https://www.nngroup.com/articles/hamburger-menus/)
- [Understanding SC 2.5.8 Target Size (Minimum) (W3C)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [Getting to the bottom of minimum WCAG-conformant interactive element size (Smashing Magazine, 2024)](https://smashingmagazine.com/2024/07/getting-bottom-minimum-wcag-conformant-interactive-element-size/)
- [Touch target size (Google)](https://support.google.com/accessibility/android/answer/7101858)
- [A guide to hover and pointer media queries (Smashing Magazine, 2022)](https://smashingmagazine.com/2022/03/guide-hover-pointer-media-queries)
- [Technique C34: using media queries to un-fix sticky headers and footers (W3C)](https://www.w3.org/WAI/WCAG21/Techniques/css/C34)
- [Understanding SC 2.4.11 Focus Not Obscured (W3C)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- [The large, small and dynamic viewport units (web.dev)](https://web.dev/blog/viewport-units)
- [Understanding SC 1.3.4 Orientation (W3C)](https://www.w3.org/WAI/WCAG22/Understanding/orientation)
- [Understanding SC 1.4.10 Reflow (W3C)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
