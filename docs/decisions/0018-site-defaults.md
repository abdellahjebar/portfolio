# 0018. Site defaults: no bounce, Klein selection, a drawn scrollbar, a steady layout

- Status: Accepted
- Date: 2026-12-21
- Category: design
- Revisit when: Chrome repaints a styled scrollbar when a CSS variable changes (the rebuild trick is no longer needed), Firefox can draw a scrollbar with sharp corners, the scroll script shows up in interaction measurements, or readers ask for the touchpad swipe back

## Context

Browsers bring their own behaviour to every page. The page bounces past its top and bottom edges, and sideways on touchpads. Text is selected in the system colour. The scrollbar takes the operating system's shape. The layout moves sideways when a scrollbar appears. Phones flash a grey box on tap and enlarge text when held sideways. Headings break where the line runs out.

None of it follows the identity: the colours of [0002](0002-colour.md) and [0006](0006-dark-theme.md), the sharp corners of [0005](0005-corners.md), the grid of [0010](0010-grid-layout.md). The curtain footer of [0017](0017-navigation.md) adds a case of its own: a Klein blue flat beside a scrollbar drawn for paper.

This decision sets what every page does before any component: the base styles of the site.

## Options considered

| Topic | Options |
|---|---|
| **Bounce** | B1. Keep it. B2. Stop it at the top and bottom only (`overscroll-behavior-y: none`). B3. Stop it in every direction (`overscroll-behavior: none`) |
| **Selection** | S1. System colour. S2. Klein with paper text, inverted on the Klein footer |
| **Scrollbar** | C1. System scrollbar. C2. Colours only (`scrollbar-color`). C3. A drawn scrollbar: 12 px, square, no arrows (`::-webkit-scrollbar`), with C2 for Firefox |
| **Track beside the footer** | T1. Paper everywhere. T2. The track takes the footer colour where the footer shows, and the part of the thumb beside it takes the footer's text colour |
| **Layout stability** | G1. Let the page move when a scrollbar appears. G2. Reserve its space (`scrollbar-gutter: stable`) |
| **Small defaults** | No tap flash; no text inflation (`text-size-adjust: 100%`); `text-wrap: balance` for headings and `pretty` for paragraphs |

## Constraints (pass or fail)

- **Contrast** of at least 4.5:1 for selected text and 3:1 for the scrollbar thumb against what surrounds it (WCAG 2.2, 1.4.3 and 1.4.11).
- **System high-contrast modes** keep priority over the site's colours.
- **Nothing removes a reader's control:** no hidden scrollbar, no blocked zoom, no captured scrolling.
- **No JavaScript** unless a behaviour cannot be done in CSS.

| Constraint | C1 | C2 | C3 | T1 | T2 |
|---|---|---|---|---|---|
| Thumb at least 3:1 against the track | Pass | Pass | Pass (3.2 light, 4.2 dark) | Fail over the footer (about 1.2) | Pass (9.5 light, 9.2 dark) |
| No JavaScript | Pass | Pass | Pass | Pass | Fail: accepted, see the decision |

## Criteria, in order of importance

1. **Accessible:** readable, operable, respects system settings.
2. **Consistent with the identity:** colours, sharp corners, grid.
3. **Robust across browsers:** where a feature is missing, the native behaviour returns.
4. **Costs nothing** on the pages sent to the browser.

## How the options were compared

- **Research.** Browser documentation and support data for each property: Chrome on scrollbar styling, web-features for `scrollbar-color` (Baseline since Safari 26.2) and `scrollbar-gutter`, MDN for `::selection` and `overscroll-behavior`, Chrome's guides on browser interface theming and typography.
- **Test page.** Every option was rendered on the private test page, light and dark, from 360 to 1920 px, with a key to switch each one. Its texts and layout are not decisions.

What the test showed:

- **Chrome ignores the drawn scrollbar as soon as `scrollbar-color` is set** on the same element. The standard colours must therefore go to Firefox alone, behind `@supports not selector(::-webkit-scrollbar)`.
- **`scrollbar-gutter: stable` works**, but `document.documentElement.clientWidth` reports it wrongly. Measured on elements, the grid's right edge stays at the same place on a long and a short page.
- **The page has one scrollbar for its whole height**, so CSS alone cannot paint part of it in the footer colour. A script measures how much footer shows and writes it to a variable.
- **Chrome does not repaint a drawn scrollbar when a variable changes.** The only way found is to rebuild it, by switching `overflow-y` off and on in the same frame.
- **Over the Klein track, the grey thumb fell to about 1.2:1** (1.1 in dark). Painting the part beside the footer in the footer's text colour brings it to 9.5:1 and 9.2:1. The colour change follows the scroll to the pixel (Edge, 1440 and 390 px, light and dark, five positions).
- **In a high-contrast mode** (`forced-colors: active`, simulated in Edge, light and dark), the page takes the system's colours, the Klein footer included, and the drawn scrollbar gives way to the system's own: an outlined thumb, clearly visible. Nothing of the site's colours is left to fix.

## Decision

**B3, S2, C3 with T2, G2, and the small defaults.**

### Bounce

- **`overscroll-behavior: none`** on `html` and `body`: the page stops at its edges, in every direction.

### Selection

- **Klein with paper text** in the light theme, **light blue with dark text** in the dark theme: the same pair as the footer of [0017](0017-navigation.md). Contrast 9.5:1 and 9.2:1.
- **Inverted inside the footer**: paper with Klein text, so a selection never disappears into the flat.
- The same colours for `::target-text`, the text a link highlights.

### Scrollbar

- **Drawn in Chrome, Edge and Safari:** 12 px wide, a square thumb 8 px wide (a 2 px transparent border on each side), at least 48 px long, no arrows, a 1 px rule on its inner edge.
- **The thumb is the ink at 50 % over the paper**, at 75 % on hover and when dragged. Contrast 3.2:1 in light, 4.2:1 in dark.
- **Firefox** gets the same colours with `scrollbar-color`, in its own shape.
- **The track takes the footer colour where the footer shows**, and **the part of the thumb beside it takes the footer's text colour**. A script writes two variables (how much footer shows, how much thumb lies beside it), once per frame while scrolling, and rebuilds the scrollbar so Chrome repaints it.
- **The script is a client component** in `src/components`, the only place [0016](0016-code-structure.md) allows one. It runs only where the drawn scrollbar is shown.
- **High-contrast modes need no rule of their own:** the browser already replaces the site's colours and the drawn scrollbar with the system's (see the test).

### Layout stability

- **`scrollbar-gutter: stable`** on `html`: the scrollbar's space is always reserved, so the grid never moves between a long page and a short one.
- **`overflow-y: scroll`** on `html` as well: WebKit does not reserve the space of a drawn scrollbar (found by the browser tests of [0019](0019-browser-tests.md)), so the scrollbar is always shown instead. With the curtain footer every page is taller than the screen, so no empty track shows; phones keep their floating scrollbar.

### Small defaults

- **No tap flash:** `-webkit-tap-highlight-color: transparent`. Every link keeps its own pressed and focus states ([0011](0011-responsive-and-input.md)).
- **No text inflation:** `text-size-adjust: 100%`. Zoom is untouched.
- **Line breaks:** `text-wrap: balance` for `h1` to `h3`, `pretty` for paragraphs, list items and quotes.

## Consequences

- **The touchpad swipe back stops working on the site** in Chrome, Edge and Firefox. The browser's back button, Alt+Left and the system gestures on Android and iPhone still work.
- **Pull to refresh stops working** on Chrome for Android, since the top edge no longer bounces. The browser's reload button still works.
- **The footer-coloured track costs a script** on every page. It runs once per frame while scrolling and does nothing on phones, where scrollbars are drawn by the system. Its weight is measured by the size check.
- **It relies on a Chrome behaviour** (rebuilding the scrollbar to repaint it). If a version stops repainting this way, the track stays paper and the thumb stays grey: the page still works, it only loses the colour beside the footer.
- **The thumb's length and position are computed** the way Chrome draws them (in proportion to the page, 48 px at least). If Chrome changes this, the colour boundary on the thumb shifts by a few pixels.
- **Safari was not tested on a Mac.** Safari draws `::-webkit-scrollbar` too; to check when a Mac is available.
- **Tests** check the selection contrast in both themes, that the grid does not move between a long and a short page, and that the variables follow the footer at several scroll positions.

## Sources

- Chrome for Developers, [Scrollbar styling](https://developer.chrome.com/docs/css-ui/scrollbar-styling).
- web-features, [scrollbar-color](https://web-platform-dx.github.io/web-features-explorer/features/scrollbar-color) and [scrollbar-gutter](https://web-platform-dx.github.io/web-features-explorer/features/scrollbar-gutter).
- MDN, [::selection](https://developer.mozilla.org/en-US/docs/Web/CSS/::selection), [overscroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior) and [forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors).
- Chrome for Developers, [Browser UI theming](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/browser-ui-theming) and [Typography](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography).
- W3C, [Understanding WCAG 2.2, 1.4.11 Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).
