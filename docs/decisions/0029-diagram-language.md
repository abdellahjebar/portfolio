# 0029. Diagram language: drawn on the grid, in the tokens, made at build

- Status: Accepted
- Date: 2026-12-23
- Category: design
- Revisit when: a diagram needs more than about twelve elements, a non-linear graph has to be placed (an architecture), or a text-to-diagram tool reaches a stable version that writes real text in the tokens

## Context

The Practices page ([0028](0028-practices-page.md)) explains processes with diagrams, and articles and project pages ([0023](0023-article-layout.md), [0026](0026-project-page.md)) will show processes, layers, flows and architectures. A figure today is a picture at one of three widths, with a caption. A diagram is different: it carries text that must stay legible on a phone, it must follow the dark theme ([0006](0006-dark-theme.md)), and its meaning must reach a screen reader. How diagrams look, how they behave and how they are made are not set.

## Options considered

| Topic | Options |
|---|---|
| **Fabrication** | S1. A typed server component that writes the SVG inline at build, with a layout written for each kind of diagram. S2. S1, plus ELK.js at build to place non-linear graphs. S3. D2 (WebAssembly) at build, recoloured to the tokens. S4. Mermaid at build, through a headless browser |
| **Drawing tools** | Excalidraw, Figma, tldraw, draw.io, Penpot: set aside before scoring. Their colours are fixed at export, their text is often outlined or in `foreignObject`, and their sources are hard to review in a pull request; tldraw also needs a licence key in production |
| **Test variants** | A. Filled arrowheads, boxes 48 px high, two layouts. B. Open chevrons, boxes 56 px high, two layouts. C. Filled arrowheads, 48 px, the vertical layout everywhere |

## Constraints (pass or fail)

- **No script added;** a static build with no server ([0012](0012-framework-and-rendering.md)).
- **Real, selectable text,** in the site's fonts ([0001](0001-typography.md), [0004](0004-typography-roles.md)).
- **The dark theme through the tokens** ([0006](0006-dark-theme.md), [0015](0015-design-tokens-and-fonts.md)). An SVG in an `<img>` reads neither the page's variables nor its fonts, so the SVG is inline.
- **Every device of [0011](0011-responsive-and-input.md):** from 320 px wide, zoom to 400 %, text at 200 %.

## Criteria and weights

| Criterion | Weight |
|---|---|
| Faithful to the brand: 4 px grid, sharp corners, tokens, automatic dark theme | 20 |
| Legible at the three figure widths and on a phone, text of 12 px or more | 20 |
| Accessible: real text, a title, a long description | 15 |
| Maintainable for years: dependencies, breaking changes, review in a pull request | 15 |
| Effort for a new diagram, and room for rich graphs | 15 |
| The same output on every build | 10 |
| Weight and build cost | 5 |

The weights were set before any option was scored.

## How the options were compared

- **Pioneers:** Harry Beck and Massimo Vignelli (a network drawn as a diagram, on right and 45° angles), Edward Tufte (layering and separation; an unlabelled arrow is ambiguous), Jacques Bertin (visual variables), Otto and Marie Neurath (Isotype).
- **Practitioners, measured where the source allowed:** IBM Design Language (technical diagrams), the C4 model, Martin Kleppmann, Tailscale, Stripe, Cloudflare, Sam Rose, Bartosz Ciechanowski, ByteByteGo as a counter-example.
- **Accessibility:** the W3C tutorial on complex images, WCAG 1.4.11 (non-text contrast) and 1.4.1 (use of colour).
- **Nine tools made the same diagram** (the process of [0028](0028-practices-page.md), eight steps and one way back), rendered in light and dark with the real tokens and measured: weight, element count, text kept as text, size of the text once fitted to a 640 px column and a 358 px phone.
- **Test page.** A copy of the built site with the Practices page and the real diagram in variants A, B and C, in light and dark, at 390, 768 and 1440 px.

What the research and the test showed:

- **IBM gives the only official rules with numbers:** an 8 px grid, 1 px outlines, text of 14 px in nodes and 12 px on connectors, right-angled connectors, always a legend, never colour alone, dark theme by adjusting tints rather than inverting.
- **The C4 model:** a title and a legend for each diagram; each line goes one way and carries a precise label.
- **Measured sites** draw with strokes of 1 to 2 px, one ink and a single accent for what matters (Tailscale, Stripe).
- **On phones, most sites shrink the picture,** and its text falls to 5 or 6 px; only Sam Rose recomposes the diagram. Visualisation guides advise turning it upright, and side scrolling as a last resort.
- **The shape of the diagram matters more than the tool:** every automatic layout put the eight steps in a band 940 to 1,625 px wide, so its text fell to 5 to 9 px in the column and 3 to 5 px on a phone. The hand-written layout weighs 0.9 KB gzipped, keeps 14 px everywhere, and takes the tokens with no override.
- **Only inline SVG follows the tokens.** D2 needs `!important` on its palette classes and embeds about 5 KB of fonts; Mermaid needs a browser at build, keeps some fixed tints in the dark theme and repeats ids.
- **Checked while building the page,** a vertical layout of 272 px left only 268 px in a 320 px computer window with a classic scrollbar and had to scroll; at 264 px it fits there, and the boxes, 176 px wide, still hold the longest label with its inner space.
- **Pure Klein on the dark paper gives 1.72 to 1;** the accent for text (`--color-accent`) gives 9.46 in light and 9.15 in dark.

| Option | Brand 20 | Legible 20 | Accessible 15 | Upkeep 15 | Effort 15 | Same output 10 | Weight 5 | Score |
|---|---|---|---|---|---|---|---|---|
| S1 | 5 | 5 | 5 | 4 | 2 | 5 | 5 | 88 |
| S2 | 5 | 5 | 5 | 3 | 4 | 5 | 4 | 89 |
| S3 | 2 | 2 | 3 | 3 | 5 | 5 | 3 | 62 |
| S4 | 2 | 2 | 4 | 2 | 4 | 4 | 2 | 56 |

S2 passes S1 only by placing rich graphs, which no diagram of the Practices page needs; S4 partly fails the dark theme constraint.

## Decision

**S1 now, S2 at the first non-linear diagram. Variant B.**

### Fabrication

- **A server component, `Diagram`,** receives typed data (steps, links, the one element in accent) and writes an inline SVG at build. One layout function per kind of diagram (flow, layers, pipeline, git graph), written by hand on the grid.
- **ELK.js is added at build** the day a diagram needs a non-linear placement, with the real font measured and positions rounded to 4 px.
- **No client script,** no headless browser at build, no drawing tool.

### The language

- **Grid:** every position on the 4 px base ([0007](0007-base-unit.md)); boxes 56 px high; the gap between boxes 24 px; corners sharp ([0005](0005-corners.md)).
- **Strokes:** 1 px in the ink for boxes and links; 2 px in the accent for the one element that matters; a way back or an exception dashed 4 and 4, in the accent.
- **Arrows:** one head, an open chevron of 8 px, at the end only; links run at right angles with sharp bends.
- **Labels:** real text. The name of a step in the text font at 14 px, weight 500; a reference (an issue, a file) in the data font at 12 px, muted; a label on a link in the data font at 12 px. Text never under 12 px at any width.
- **Colour:** the ink, the muted ink, the paper and `--color-accent`, read from the tokens; never `--color-accent-fill` in a diagram; meaning never carried by colour alone, the accent always paired with a heavier stroke or a dash.
- **Density:** about twelve elements at most in one diagram; beyond that, two diagrams.

### Widths and phones

- **Two layouts for each diagram,** written at full size: a wide one (rows of four for a flow) and a vertical one 264 px wide that fits a 320 px window, even beside a classic 12 px scrollbar (a computer window narrowed to 320 px, or 1280 px zoomed to 400 %).
- **The figure chooses from its own width** with a container query, not from the screen: the wide layout when it fits at full size, the vertical one below. A diagram is never scaled down.
- **It sits in a figure of [0023](0023-article-layout.md),** usually the wide width, with its caption.

### Accessibility

- **The SVG has `role="img"`, a title and a description.**
- **Under the caption, "Text description" opens the same content as a list,** visible to everyone, in a `<details>`.
- **The ink and the accent keep a contrast of at least 3 to 1** for lines and arrowheads (WCAG 1.4.11), and 4.5 for text, in both themes.

## Consequences

- **A new kind of diagram means a new layout function,** with its test; the language stays the same.
- **Values chosen rather than found in a source:** the 8 px chevron, the 56 px box, the 24 px gap, the cap of about twelve elements, the 4 and 4 dash. They are tested like the tokens and changed by amending this record.
- **Tests** check: every diagram has a title, a description and a text description; text of 12 px or more at every width; no overflow from 320 px, at text 200 % and zoom 400 %; the wide layout above its width and the vertical one below; contrast of lines and text in both themes; no `--color-accent-fill` in a diagram; the same SVG on every build; no script added.

## Sources

- IBM Design Language, [Technical diagrams](https://www.ibm.com/design/language/infographics/technical-diagrams/design/).
- Simon Brown, [C4 model: notation](https://c4model.com/diagrams/notation).
- Edward Tufte, _Envisioning Information_ (1990), on layering and separation, and [Links and causal arrows](https://www.edwardtufte.com/notebook/links-causal-arrows-networks/).
- Jacques Bertin, _Semiology of Graphics_ (1967; Esri Press, 2010).
- Transport for London, [Harry Beck's Tube map](https://tfl.gov.uk/corporate/about-tfl/culture-and-heritage/art-and-design/harry-becks-tube-map).
- W3C WAI, [Complex images](https://www.w3.org/WAI/tutorials/images/complex/).
- W3C, [Understanding SC 1.4.11 Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) and [SC 1.4.1 Use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).
- Publications Office of the EU, [Changing chart orientation](https://data.europa.eu/apps/data-visualisation-guide/responsiveness-changing-chart-orientation).
- Sam Rose, [Load balancing](https://samwho.dev/load-balancing/).
- Tailscale, [How Tailscale works](https://tailscale.com/blog/how-tailscale-works).
