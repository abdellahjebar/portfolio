# 0010. Grid and layout: twelve columns on the line

- Status: Proposed
- Date: 2026-12-20
- Category: design
- Revisit when: real pages need a composition the grid cannot express, when the responsive behaviour is decided ([#21](https://github.com/abdellahjebar/portfolio/issues/21)), or if the reading measure proves too narrow or too wide on real texts

## Context

Decisions [0007](0007-base-unit.md), [0008](0008-type-scale.md) and [0009](0009-spacing-scale.md) set the unit (4 px), the line (28 px), the text sizes and the spaces. This decision sets the horizontal structure: page margins, columns, gutters, maximum width, reading measure and rules.

The test page used before this decision had:

- a maximum width of 1120 px and side margins of 20 to 40 px, bounded in pixels, on neither the unit nor the line;
- nine column patterns drawn by hand (such as 64 px, 1.15fr, 1.4fr and 150 px), with no shared grid;
- three different reading widths (56, 58 and 62 ch);
- nothing for screen notches.

At 768 px its case-study text ran to about 90 characters a line, above the 80 allowed.

## Options considered

| Option | Principle |
|---|---|
| **G1.** Twelve columns, Swiss tradition | 4, 8 then 12 columns, asymmetric compositions on shared column lines |
| **G2.** Sixteen columns (IBM Carbon) | A dense application grid |
| **G3.** No column grid (Every Layout) | Blocks that adapt by themselves, with a capped reading measure |
| **G4.** Two-thirds and one-third (GOV.UK) | One text column and one side column |

- **G2** was set aside early: built for dense application screens, finer than an editorial page needs.
- **G4** was set aside early: simple and readable, but too poor to compose a page with.
- **G1** and **G3** were rendered on the test page next to the previous layout, with the same margins, maximum width and reading measure, at 390, 768, 1024, 1280, 1440 and 2560 px and in landscape at 844 × 390 px. Screenshots are in [`assets/0010`](assets/0010/). They show the test page as it is, with provisional texts: its sections and texts are not decisions.

What the comparison showed:

- **G1 aligns the page.** On a wide screen, project titles, the case study, the reading text and the articles all start on the same column line, with numbers and dates in the two columns before it.
- **G3 is clean but has no visible structure.** Each block finds its own left edge, so sections do not line up with one another.
- Both keep reading lines at about 70 characters where the previous layout reached 90.

## Constraints (pass or fail)

The shared constraints of [#10](https://github.com/abdellahjebar/portfolio/issues/10): WCAG 1.4.4, 1.4.10, 1.4.12 and 2.5.8. One column of content at 320 px, with no horizontal scrolling (1.4.10), except for data tables and code, which may scroll inside their own box. Page margins respect screen notches.

## Criteria, in order of importance

1. Fits the Swiss editorial identity.
2. Reading measure between 45 and 75 characters, never above 80, on every width.
3. A maximum width that keeps wide screens composed rather than stretched.
4. Derived from the unit, rhythm and spacing scale.
5. Simple to apply with CSS Grid.

## Decision

**G1: twelve columns on the line.**

| Element | Value | Derived from |
|---|---|---|
| Columns | 4 under 640 px, 8 from 640 px, 12 from 1280 px | Divisible by 2, 3, 4 and 6 |
| Gutter | 28 px on every screen | The line (0007), `--rhythm-1` (0009) |
| Page margin | 20 px at 320 px to 56 px at 1440 px, rounded to 4 px | The unit (0007), `--rhythm-2` (0009) |
| Content width | 1328 px at most, centred above 1440 px | 1440 px minus two 56 px margins |
| Reading measure | 30 rem (540 px) at most, about 70 characters | 18 px Satoshi (0007), at about 7.7 px a character |
| Rules | 1 CSS pixel | |

The page margin at each test width:

| Screen | 320 | 390 | 768 | 1024 | 1280 | 1440 |
|---|---|---|---|---|---|---|
| Margin | 20 | 24 | 36 | 44 | 52 | 56 |

At 320 px the content is 280 px wide: ten lines of 28 px.

The tokens:

```css
--columns: 4;            /* 8 from 40rem, 12 from 80rem */
--gutter: 1.75rem;
--margin: round(nearest, clamp(1.25rem, 0.6071rem + 3.2143vw, 3.5rem), 0.25rem);
--content-max: 83rem;
--measure: 30rem;

.wrap {
  max-width: calc(var(--content-max) + 2 * var(--margin));
  margin-inline: auto;
  padding-left: max(var(--margin), env(safe-area-inset-left));
  padding-right: max(var(--margin), env(safe-area-inset-right));
}
```

The page needs `viewport-fit=cover` in its viewport tag for the notch insets to apply.

**How the grid is used:**

- **One shared column line for content.** From 640 px, the first two columns hold labels, numbers and dates; content starts at column 3. On a phone, list numbers take the first of four columns and the text the other three.
- **Running text never exceeds the measure**, whatever its columns. At 1440 px, the reading text spans five columns (537 px).
- **Side panels need room.** A data panel sits next to the text only when it gets four columns of 12; below 1280 px it goes under the text. At 1024 px, four columns of 12 were too narrow and broke its lines.
- **Named areas.** The page grid has three areas: full width (backgrounds and full-bleed rules), content (the columns) and text (the measure). An element leaves the text area for the content or the full width without a nested container.
- **`subgrid`** aligns the inner columns of lists (number, title, summary, metadata) on the page columns. Browsers without it fall back to the element's own columns.
- **Media queries set the page; container queries set the components.** The column count follows the screen; a component's inner layout follows the space it is given.

Why G1 rather than G3:

- **It fits the identity.** Sharp corners, hairlines and a single accent call for visible order; a shared column line gives it.
- **Every value comes from the system.** The gutter is the line, the margins grow on the unit up to two lines, and the content width follows the 1440 px design range of 0007.
- **It keeps the measure**, as G3 does, by capping running text at 30 rem.

## Consequences

- **Nine column patterns become one grid.** No layout uses widths of its own without a new record.
- **Each asymmetric composition needs a reason**, such as a label beside its content or data beside its text. The grid is an aid, not a goal.
- **Rules do not shift the line.** A 1 px rule is counted inside the space around it, so text after a rule stays on the 28 px grid. Rules thinner than 1 px are not used: they disappear on some screens and change with zoom.
- **The breakpoints at 640 and 1280 px are provisional.** They are confirmed or changed with the responsive behaviour in [#21](https://github.com/abdellahjebar/portfolio/issues/21). The navigation is decided there too.
- **Wide screens.** Above 1440 px the content stays 1328 px wide and centred; full-width backgrounds and rules may run to the screen edges.
- **Notches.** In landscape on a notched phone, the side margin grows to the inset when the inset is larger. This is checked on a real phone.
- **With Tailwind**, the grid is a theme extension: `--gutter` is `7`, and the margin, content width and measure are added as tokens.

## Sources

- [Line length readability (Baymard Institute)](https://baymard.com/blog/line-length-readability)
- [Understanding SC 1.4.10 Reflow (W3C)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
- [Axioms (Every Layout)](https://every-layout.dev/rudiments/axioms/)
- [2x Grid (IBM Carbon Design System)](https://carbondesignsystem.com/elements/2x-grid/overview/)
- [Layout (GOV.UK Design System)](https://design-system.service.gov.uk/styles/layout/)
- [Window size classes (Android Developers)](https://developer.android.com/develop/ui/compose/layouts/adaptive/window-size-classes)
- [Designing a utopian layout grid (Utopia)](https://utopia.fyi/blog/designing-a-utopian-layout-grid/)
- [Raster (Rasmus Andersson)](https://rsms.me/raster/)
- [Full-bleed layout using CSS Grid (Josh W. Comeau)](https://joshwcomeau.com/css/full-bleed/)
- [Layout breakouts with CSS Grid (Ryan Mulligan)](https://ryanmulligan.dev/blog/layout-breakouts/)
- [Named grid lines (MDN)](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Named_grid_lines)
- [CSS subgrid (web.dev)](https://web.dev/articles/css-subgrid)
- [Designing websites for iPhone X (WebKit)](https://webkit.org/blog/7929/designing-websites-for-iphone-x/)
- [env() (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/env)
- [Grid Systems in Graphic Design (Josef Müller-Brockmann, 1981)](https://openlab.citytech.cuny.edu/langecomd3504fa2019/files/2018/10/MullerBrockmann_Grid_Des-Phil.pdf)
