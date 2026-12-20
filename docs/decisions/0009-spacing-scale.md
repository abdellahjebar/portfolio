# 0009. Spacing scale: the unit inside, the rhythm between

- Status: Proposed
- Date: 2026-12-20
- Category: design
- Revisit when: real pages need a space the scale does not have, when the grid is decided ([#20](https://github.com/abdellahjebar/portfolio/issues/20)), or when the responsive behaviour is decided ([#21](https://github.com/abdellahjebar/portfolio/issues/21))

## Context

Decision [0007](0007-base-unit.md) set a 4 px unit and a 28 px rhythm: reading text is 18 px on a 28 px line. Decision [0008](0008-type-scale.md) set the text sizes. This decision sets the spaces: inside components, between blocks and between sections.

The test page used before this decision had 20 different fixed spaces, 8 of them not multiples of 4 (such as 6, 10, 14 and 22 px), plus 6 different fluid spaces bounded in pixels. No rule linked them.

## Options considered

| Option | Inside components | Between paragraphs | Between sections |
|---|---|---|---|
| **A.** Multiples of 8 px, fixed (IBM Carbon, Atlassian) | 8, 16, 24 | 16 | 96 on every screen |
| **D16.** Unit inside, rhythm between, paragraphs 16 px | 4, 8, 12, 16, 24 | 16 | 56 to 112, multiples of 28 |
| **D28.** Unit inside, rhythm between, paragraphs 28 px | 4, 8, 12, 16, 24 | 28 | 56 to 112, multiples of 28 |

- **A** is the most common industry scale. Its large spaces do not follow the 28 px line, so blocks fall between grid lines. Fixed at 96 px, the space between sections is too large on a phone and leaves about 96 px of empty space at the top of each section in landscape.
- **D16** and **D28** use the 4 px unit inside components and multiples of the 28 px line between blocks and sections. They differ only in the space between paragraphs.
- **Multiples of 4 px only**, with no link to the rhythm, was set aside: it gives no rule for large spaces.
- **Fluid space pairs derived from the type scale** (the Utopia method) were set aside: built on the 18 px reading size, they give 18, 27, 36 and 54 px, which fall neither on the unit nor on the rhythm.

The four modes (the previous spaces, A, D16 and D28) were rendered on the test page at 390 px, at 1440 px with the 28 px grid shown, and in landscape at 844 × 390 px. Screenshots are in [`assets/0009`](assets/0009/). They show the test page as it is, with provisional texts: its layout and sections are not decisions.

## Constraints (pass or fail)

The shared constraints of [#10](https://github.com/abdellahjebar/portfolio/issues/10): WCAG 1.4.4, 1.4.10, 1.4.12 and 2.5.8. Spaces must leave room for the text spacing a reader can impose under 1.4.12 (paragraph spacing of 2 times the font size, line height of 1.5) without content being cut.

## Criteria, in order of importance

1. Derived from the base unit and rhythm.
2. Large spaces that breathe on wide screens and shrink on phones and in landscape.
3. Few named steps.
4. Expressible as design tokens.

## Decision

**D28: the unit inside components, the rhythm between them.** Every space is either a multiple of 4 px, inside a component, or a multiple of the 28 px line, between blocks. Paragraphs are separated by one full line, so every line of text stays on the grid.

| Token | Value | Use |
|---|---|---|
| `--space-1` | 4 px | Icon to its label, hairline offsets |
| `--space-2` | 8 px | Between chips, between a label and its value |
| `--space-3` | 12 px | Inside small controls (padding of chips and buttons) |
| `--space-4` | 16 px | Inside data boxes, between a title and its eyebrow |
| `--space-6` | 24 px | Between items of a list, around the navigation |
| `--rhythm-1` | 28 px | Between paragraphs, between a section title and its content, inside cards |
| `--rhythm-2` | 56 px | Between groups inside a section |
| `--section` | 56 to 112 px | Between sections |

The uses of `--space-*` are indicative: each component picks its own steps when it is built.

The space between sections is fluid between 320 and 1440 px and rounded to the nearest multiple of 28 px, so it is always 2, 3 or 4 lines:

| Screen | 320 | 390 | 768 | 1024 | 1440 |
|---|---|---|---|---|---|
| `--section` | 56 | 56 | 84 | 84 | 112 |

On short screens, under 480 px high (a phone in landscape), it stays at 56 px.

The tokens:

```css
--space-1: 0.25rem;
--space-2: 0.5rem;
--space-3: 0.75rem;
--space-4: 1rem;
--space-6: 1.5rem;
--rhythm-1: 1.75rem;
--rhythm-2: 3.5rem;
--section: clamp(3.5rem, 2.5rem + 5vw, 7rem);
--section: round(nearest, clamp(3.5rem, 2.5rem + 5vw, 7rem), 1.75rem);

@media (max-height: 30rem) {
  :root { --section: 3.5rem; }
}
```

The first `--section` line is the fallback for browsers without CSS `round()`. They get the same space, not rounded to the line.

Why D28 rather than A:

- **It follows the rhythm.** With A, large spaces of 48 or 96 px fall between the 28 px lines. With D, every block starts on a line.
- **It adapts to the screen.** 56 px between sections on a phone, 112 px on a wide screen, 56 px in landscape. A keeps 96 px everywhere.
- **It needs fewer steps.** Inside components, the unit gives every small space; between them, two multiples of the line and one fluid section space are enough.

Why 28 px between paragraphs rather than 16 px:

- **The grid holds.** With 16 px, every paragraph after the first starts 12 px off the line, and the whole page drifts from the grid.
- **It is the classic book setting**: one blank line between paragraphs, the convention of Swiss typography and its baseline grid.

D16 keeps the same large spaces and remains a valid alternative if paragraphs feel too separated on real pages.

## Consequences

- **Twenty-six values become eight.** No other space is used without a new record.
- **Grouping follows proximity.** Space inside a group is always smaller than space between groups, and the space above a section title (`--section`) is larger than the space below it (`--rhythm-1`).
- **Components use the unit only.** Padding, gaps and offsets inside a component never use `--rhythm-*` or `--section`.
- **Blocks that are not text** (images, data boxes, code) must have heights in multiples of 28 px, or their surrounding space must compensate, for the following text to fall back on the grid. This is checked with the grid overlay when pages are built.
- **The section space contains a `vw` part.** It is a space, not a text size, so WCAG 1.4.4 does not apply. With zoom, it moves towards its phone value, which is what zoomed reading needs.
- **Paragraph spacing set by a reader** under WCAG 1.4.12 (2 times the font size, 36 px) replaces the 28 px: no container has a fixed height, so nothing is cut.
- **With Tailwind**, whose spacing multiplier is 4 px, `--space-*` match the default classes (`gap-2` is 8 px), and `--rhythm-1` is `7`. `--rhythm-2` and `--section` are added as theme tokens.

## Sources

- [Spacing (IBM Carbon Design System)](https://carbondesignsystem.com/elements/spacing/overview/)
- [Spacing (Atlassian Design System)](https://atlassian.design/foundations/spacing)
- [Spacing (GOV.UK Design System)](https://design-system.service.gov.uk/styles/spacing/)
- [Space in design systems (Nathan Curtis, EightShapes)](https://medium.com/eightshapes-llc/space-in-design-systems-188bcbae0d62)
- [Fluid space calculator (Utopia)](https://utopia.fyi/space/calculator/)
- [Modular scale (Every Layout)](https://every-layout.dev/rudiments/modular-scale/)
- [Proximity principle in visual design (Nielsen Norman Group)](https://www.nngroup.com/articles/gestalt-proximity/)
- [round() (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/round)
- [Padding (Tailwind CSS)](https://tailwindcss.com/docs/padding)
