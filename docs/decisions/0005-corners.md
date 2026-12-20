# 0005. Corners: sharp

- Status: Accepted (provisional)
- Date: 2026-12-20
- Category: design
- Revisit when: the page structure (grid, spacing and type scale) is decided, or a real page shows a component that needs a curve

## Context

The identity is meant to be strict, with ease. Corners are where that tension is most visible: most interfaces round them, a few keep them square.

The portfolio is a personal statement, not a product built to please the widest audience. Its first job is to reflect its author faithfully.

## Options considered

The five options were rendered on the test page with the final identity: Papier clair, the Klein accent and the typography roles of [decision 0004](0004-typography-roles.md). Screenshots of the two finalists are in [`assets/0005`](assets/0005/).

| Option | Result |
|---|---|
| Sharp, 0 px | Rectilinear and editorial. Strict, with no softness in the forms. |
| One radius, 4 px | Slightly softened everywhere, including elements that are not interactive. |
| One radius, 8 px | Clearly softer, closer to a product interface. |
| Squircle, 14 px | Softest; reads as a consumer product next to Geist Mono. Chromium only. |
| Hybrid, 0 · 4 · 8 | Sharp structure, rounded controls and containers, nested radii concentric. The most balanced on paper. |

What the major systems do:

- **IBM Carbon** keeps corners square and builds hierarchy with 1 px rules and surface changes. This comes from secondary sources: the official rationale was not found.
- **Apple** (2025) uses concentric shapes: an inner radius equals the outer radius minus the padding between them.
- **Material 3, Radix Themes and Vercel** use short radius scales, from about 4 to 12 px, growing with the size of the element.
- **`corner-shape: squircle`** ships in Chromium only. Safari and Firefox fall back to a plain radius.

## Criteria, in order of importance

1. Fit with the intended identity: strict, with ease, and coherent with the typefaces and icons.
2. A systematic rule: few values, computable.
3. The same rendering in every browser.
4. Easy to change later: tokens, not hard-coded values.

## Decision

Sharp corners, 0 px, everywhere.

The only exception is a shape that is round by nature, such as a status dot or a profile picture. A circle is not a rounded corner.

## Why

- **Lineage.** A strict grid, reduced forms and square corners belong to the International Typographic Style (Swiss style), the tradition the identity already follows: neutral palette, one functional accent, hierarchy through type.
- **Coherence with the data layer.** Geist Mono places every character in a cell of the same width, so its text is itself a grid of rectangles. Square corners extend that grid instead of breaking it.
- **The simplest rule.** One value, nothing to compute and no browser difference.

## The known counter-argument

People generally prefer curved objects to angular ones (Bar and Neta, 2006), and sharp contours have been linked to a mild sense of threat (2007). Later work suggests curves are simply pleasant in themselves. These studies concern objects, not page layouts.

The choice is made knowingly: this site favours an accurate reflection of its author over the widest immediate appeal.

## Consequences

- **The ease moves elsewhere.** It is carried by motion (short, decelerating transitions without bounce, with reduced motion respected), by generous space, and by the curves inside the letters and icons: Satoshi, Zodiak and Phosphor.
- **Guardrails against brutalism.** Zero radius is also a marker of brutalism and neo-brutalism, a trend that may date quickly. To stay on the Swiss and editorial side:
  - structure is drawn with 1 px rules, in two strengths: a soft rule to separate, an ink rule to structure;
  - no shadows, and no thick or offset borders;
  - colour stays restrained, as decided in [0002](0002-colour.md).
- **The focus indicator** follows the element's shape, so it is square too.
- **Corners stay a token** (`radius`, set to 0), so that a later decision can change them in one place.
- **Squircle and the hybrid option are set aside.** A new record can revisit them, for instance if a component needs a curve on real pages.

## Sources

- [International Typographic Style (Wikipedia)](https://en.wikipedia.org/wiki/Swiss_Style_(design))
- [Bar and Neta (2006), Humans prefer curved visual objects](https://pubmed.ncbi.nlm.nih.gov/16913943/)
- [Curvature preference beyond threat (2015)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4603793)
- [Neobrutalism (Nielsen Norman Group)](https://www.nngroup.com/articles/neobrutalism/)
- [Apple, Get to know the new design system (WWDC25)](https://developer.apple.com/videos/play/wwdc2025/356/)
- [corner-shape: squircle (Can I use)](https://caniuse.com/mdn-css_properties_corner-shape_squircle)
- [Beyond border-radius: the CSS corner-shape property (Smashing Magazine)](https://www.smashingmagazine.com/2026/03/beyond-border-radius-css-corner-shape-property-ui/)
- [Rules versus borders, a style guide (Frédérick Madore)](https://www.frederickmadore.com/style-guide)
