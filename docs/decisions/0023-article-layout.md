# 0023. Article layout

- Status: Accepted, amended by [0024](0024-article-pipeline.md) (code on the paper with a 1 px rule)
- Date: 2026-12-22
- Category: design
- Revisit when: the first real articles are written and read on phones, an article needs a fourth image width, or the content pipeline (0024) cannot express a part of this layout

## Context

Projects and Writing are told as articles: the steps, the decisions behind them and pictures of the work, not a gallery of screenshots. Every page already opens with its title at the "title" size and a narrow column on the grid ([0021](0021-page-opening-and-contact.md)). An article needs more than that: pictures of interfaces and diagrams, captions, notes, quotes, code, its date and subjects, and a way to the next article.

This record sets the layout of an article page. How articles are written and built (the file format, the tools, the checks) is a separate decision, 0024, to come.

## Options considered

| Option | Principle |
|---|---|
| **A.** The column alone | Everything in the narrow column, pictures included; notes at the end; date and subjects under the title |
| **B.** The column and its margins | Text in the narrow column; pictures in three widths only (the column, wide, the whole grid); notes in the right margin; date and subjects in the left margin |
| **C.** The magazine | A picture across the screen first, a large centred title, a drop cap, a large centred quote, pictures across the screen |
| **D1.** B with an opening picture, title first | B, with one picture across the grid under the title |
| **D2.** B with an opening picture, picture first | B, with the picture across the grid above the title |

## Constraints (pass or fail)

- **The text stays readable:** 45 to 75 characters a line on a computer, about 40 on a phone (Bringhurst, Butterick); the reading size of [0007](0007-base-unit.md) and [0008](0008-type-scale.md), 18 / 28 px.
- **Every page opens the same way:** the title at the same height on every page ([0021](0021-page-opening-and-contact.md); Ruder: "The height of chapter beginnings is the same throughout the work").
- **The grid of [0010](0010-grid-layout.md):** every picture, note and margin on whole columns.
- **Nothing overflows** from 320 px, at text 200 % and zoom 400 % ([0011](0011-responsive-and-input.md)).
- **No script** for any part of the layout.

| Constraint | A | B | C | D1 | D2 |
|---|---|---|---|---|---|
| Text readable | Pass | Pass | Pass | Pass | Pass |
| Every page opens the same way | Pass | Pass | Fail | Pass | Fail |
| On whole columns | Pass | Pass | Fail (pictures across the screen) | Pass | Pass |
| No overflow, no script | Pass | Pass | Pass | Pass | Pass |

## Criteria, in order of importance

1. **Readable:** the line length, on a phone, at large text sizes.
2. **On the grid and the rhythm:** whole columns, few picture sizes.
3. **Calm:** one accent, the roles of the three typefaces, nothing for show.
4. **Fit for a project told as an article:** pictures of interfaces large enough to read, decisions, code, notes.

## How the options were compared

- **Survey.** 19 article pages measured at 1440 and 390 px: the private gallery (Guillermo Rauch, Thorsten Ball, Jake Lazaroff, Emil Kowalski, Paco Coursey, Rauno Freiberg, Brent Jackson, Rasmus Andersson, Frank Chimero, Aeon, Kinfolk, Cereal), writers on their own work (Craig Mod, Maggie Appleton, Bartosz Ciechanowski, Josh Comeau), Works in Progress, Linear, and Matthew Butterick's *Practical Typography*.
- **Design references.** Massimo Vignelli, *The Vignelli Canon* (2010); Josef Müller-Brockmann, *Grid Systems* (1981); Karl Gerstner, *Designing Programmes* (1964); Emil Ruder; Robert Bringhurst through Butterick and Rutter.
- **Test page.** A copy of the built site with one article in A, B, C, D1 and D2, with pictures of the site itself and a diagram, at 1440 and 390 px.

What the survey, the references and the test showed:

- **One column of text, flush left,** on every site but one (Cereal, justified). Text of 16 to 22 px, line height 1.4 to 1.75, about 40 to 48 characters a line on phones. Butterick: 45 to 90 characters, line spacing 120 to 145 %. Vignelli: "Most of the time we use flush left."
- **Subheads at the size of the text** on the calmest sites (Ball, Coursey, Kowalski). Vignelli: "I prefer to keep the same size for heads and subheads in a text, and just make them in bold, with a line space above and none below."
- **Pictures behave in three ways:** in the column (Rauch, Freiberg, Ciechanowski, Comeau), wider than the text (Chimero ×1.46, Linear ×1.56, Appleton ×1.26), or across the screen (Aeon, Works in Progress, Kinfolk). In the column, an interface is too small to read.
- **Few picture sizes.** Müller-Brockmann: "The fewer the differences in the size of the illustrations, the quieter the impression." Vignelli: pictures on the same grid as the text, and no "limpy layouts with little pictures spreaded around the pages".
- **Captions, when present, are small, set in a monospaced face and muted** (Chimero, Aeon): the data role of Geist Mono ([0001](0001-typography.md), [0004](0004-typography-roles.md)).
- **Margin notes** on the most careful sites (Coursey, Appleton, Freiberg); notes at the end elsewhere.
- **The date and subjects sit near the title, small;** reading time is almost never shown.
- **The end of an article is quiet:** at most a link to the next one. No share buttons in the gallery.
- **On the test page,** C read as a magazine and broke the opening of every other page; D2 pushed the title under the picture, so on a phone the reader no longer sees at once which page this is. D1 kept the opening of [0021](0021-page-opening-and-contact.md) and gave the project its picture.

## Decision

**D1: the column and its margins, with an opening picture under the title.**

### Opening

- **The title** as on every page ([0021](0021-page-opening-and-contact.md)): the "title" size, at the same height.
- **The opening picture**, when the article has one, right under the title, **across the grid** (columns 1 to 12, 1 to 8, 1 to 4), inside the page margins. Its proportions are kept: never cropped. An article without a picture opens like any other page.
- **The date and subjects** in Geist Mono: in the left margin (columns 1 to 2), beside the first paragraph, from 80 rem; under the title below it. No reading time.

### Text

- **The narrow column of [0021](0021-page-opening-and-contact.md):** columns 3 to 8 on 12, 1 to 6 on 8, the full width on 4. Reading text at 18 / 28 px, flush left.
- **Subheads at the size of the text,** in the title weight, two lines (56 px) above, none below.
- **Quotes** in Zodiak, the voice role, at step 2, in the column.
- **Code** in Geist Mono, in the column, on the surface colour, scrolling sideways rather than wrapping.

### Pictures

- **Three widths only:** the column (3 to 8), wide (3 to 10), the whole grid (1 to 12). On 8 columns, wide and whole grid both take 1 to 8; on 4 columns every picture takes the four columns.
- **Captions** under the picture, in Geist Mono, muted, aligned with its left edge.
- Two pictures side by side (for instance two phone screens) share a width, separated by one gutter.

### Notes

- **In the right margin** (columns 10 to 12), beside their paragraph, from 80 rem; **under their paragraph**, with a soft rule at their left, below it. The reference is a small number in Klein; the note repeats it.
- No list of notes at the end.

### End

- **A rule, then the previous and next articles** in Geist Mono, each a 44 px target.

## Consequences

- **The grid's twelve columns are used for the first time beyond the column of text:** margins carry the data and the notes, pictures take whole columns.
- **The content pipeline (0024) must express** an opening picture, a picture with its width (column, wide, whole grid) and caption, a pair of pictures, a margin note tied to its paragraph, a quote, code, the date and the subjects.
- **Picture heights are not yet set on the 28 px rhythm:** proportions are kept as they are. To revisit with the first real pictures.
- **Tests** check, at the widths of 0011: the title at the same height as on other pages; the opening picture across the grid and uncropped; text in the column with 45 to 75 characters a line on computers; the three picture widths on their columns; notes in the margin from 80 rem and under their paragraph below; the date and subjects in the left margin from 80 rem; nothing overflowing at 320 px, text 200 % and zoom 400 %; no script added by the article.

## Sources

- Massimo Vignelli, [*The Vignelli Canon*](https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf) (2010).
- Josef Müller-Brockmann, *Grid Systems in Graphic Design* (1981), [excerpt](https://neugraphic.com/muller-brockmann/muller-brockmann-text2.html).
- Karl Gerstner, *Designing Programmes* (1964), excerpt in *Graphic Design Theory* (Armstrong, 2009).
- Emil Ruder, [texts on typography](https://neugraphic.com/ruder/ruder-text1.html) (1959).
- Matthew Butterick, [*Typography in ten minutes*](https://practicaltypography.com/typography-in-ten-minutes.html), *Practical Typography*.
- Richard Rutter, [*The Elements of Typographic Style Applied to the Web*](http://webtypography.net/) (after Bringhurst).
