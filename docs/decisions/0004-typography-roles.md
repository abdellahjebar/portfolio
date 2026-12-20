# 0004. Typography roles: one voice per family

- Status: Accepted
- Date: 2026-12-20
- Category: design
- Amends: [0001](0001-typography.md), title role only
- Revisit when: the page structure (grid, spacing and type scale) is decided

## Context

[Decision 0001](0001-typography.md) chose three families and set Geist Mono for titles and labels. In practice, that gives Geist Mono two jobs: the titles, and the data around the content (numbers, dates, labels, navigation).

Two things made this worth revisiting:

- **Balance.** The identity is meant to be strict, with ease. Sharp corners, hairlines and the grid already carry the strictness. With monospaced titles as well, nothing on the page carries the ease.
- **Practice.** The common pattern, including in Swiss-style portfolios, keeps a monospaced face for metadata (dates, indices, labels) and sets titles in a sans or a serif. Monospaced titles are accepted as a deliberate style, but they are the less common choice.

## Options considered

The three options were rendered on the test page with the final identity: Papier clair, the Klein accent and sharp corners. Screenshots are in [`assets/0004`](assets/0004/).

| Option | Result |
|---|---|
| Geist Mono titles (0001) | One technical voice across the page. Titles and data blend; the hero title runs to three lines. |
| Satoshi 500 titles | Calmer, editorial titles; the hero title fits in two lines. The monospaced data stands out as its own layer. |
| Satoshi 700 titles | Strongest hierarchy on small titles, but the hero title becomes heavy. |

## Criteria, in order of importance

1. Fit with the intended identity: strict, with ease.
2. Hierarchy that reads at first glance.
3. Large titles that stay solid and legible.
4. Geist Mono keeps enough presence to carry the engineering voice.

## Decision

Satoshi 500 for titles. Each family now has one role:

| Family | Role | Weight |
|---|---|---|
| Satoshi | Text: titles and reading | 500 for titles, 350 for reading (see 0001) |
| Geist Mono | Data: indices, dates, labels, technologies, measures, navigation, buttons, code | as in 0001 |
| Zodiak | The rare voice: announcements and quotes | as in 0001 |

Hierarchy between titles comes from size, not weight.

## Consequences

- **The data layer is clearer.** Because Geist Mono no longer sets titles, numbers, dates and labels read as a distinct technical layer, and the engineering voice is carried by it.
- **Some singularity is lost.** A page set entirely in a monospaced face is rarer. The identity relies instead on the data layer, Zodiak, the Klein accent, the sharp corners and the content itself.
- **Title settings are provisional:** letter spacing of −0.03 em, −0.02 em and −0.01 em from the largest title level to the smallest, and a line height of 1.04 on the largest. They will be set with the type scale in the page structure decision.
- **Small titles may need weight 600** if 500 reads too soft on real pages. This is a fine adjustment within this decision, not a new one.
- **No new font and no licence change:** the three families of 0001 are unchanged.

## Sources

- [The rule of three typefaces (Typography Essentials)](https://www.oreilly.com/library/view/typography-essentials/9781592535231/xhtml/ch43.html)
- [Limit your typefaces (Uxcel)](https://app.uxcel.com/courses/typography-basics/typographic-principles-438/limit-your-typefaces-8446)
- [Considerations when mixing typefaces (SitePoint)](https://www.sitepoint.com/considerations-when-mixing-typefaces/)
- [A Swiss-style portfolio proposal keeping mono for dates, indices and metadata](https://github.com/MDwihardikKPutra/Portfolio/issues/17)
- [What makes a monospace font work beyond looking like code (studio2am)](https://studio2am.co/blogs/news/what-makes-a-monospace-font-work-beyond-looking-like-code)
- [A three-family specimen: serif, sans and mono for metadata](https://williamzujkowski.github.io/remarque/specimen/)
