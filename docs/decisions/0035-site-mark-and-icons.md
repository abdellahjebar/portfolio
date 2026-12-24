# 0035. The site's mark "aj" and its icons, social image and X

- Status: Accepted, amended by [0036](0036-mark-in-the-header.md) (the mark replaces the name in the header)
- Date: 2026-12-24
- Category: design
- Amends: [0021](0021-page-opening-and-contact.md) (X joins GitHub and LinkedIn on the Contact page)
- Revisit when: the site has its own domain, the owner draws a mark of his own (the ligature below), or a browser changes how it shows tab icons in a dark theme

## Context

The site has no mark: no tab icon (browsers draw a globe), no home-screen icon, no web app manifest, no image when a link is shared, no theme colour. The name is set in text in the header ([0022](0022-header-and-phone-menu.md)), as the home title ([0025](0025-home-page.md)) and in the footer ([0017](0017-navigation.md)).

A tab icon is 16 px wide. Browser tabs come in light and dark themes; Safari 26 reads SVG tab icons but ignores a `prefers-color-scheme` rule inside them (WebKit bug 309949, open in March 2026). Klein blue `#002fa7` alone reaches about 1.5:1 on a dark tab. Android crops home-screen icons to a circle, iOS rounds their corners. The same mark is wanted outside the site, as the owner's picture on X.

## Options considered

Three rounds on a test page, each mark at its real size in light, dark and Safari dark tabs at 16 px, at 32 px, as iPhone and Android home-screen icons, in a social preview and beside the name in the header.

| Round | Options |
|---|---|
| **1. Directions** | P1. A Klein square, no letter. P1b. The same with a paper frame. P2a. A in Satoshi. P2b. J in Satoshi. P2c. J in Zodiak. P3. AJ in Geist Mono. P4. AJ drawn on a grid of square modules. P5. The owner's handwritten paraph |
| **2. AJ monograms** | M1. AJ set closer. M2. A ligature: the A's right leg is the J's stem. M3. A and J on a diagonal. M4. "aj" in lower case |
| **3. The ligature** | M2 with a pointed apex, with a more open counter, with a shorter or a longer hook, with a straighter left leg (F1), with a shorter hook (F2) |

## Constraints (pass or fail)

- **Font licences.** Satoshi and Zodiak (ITF Free Font Licence 2.0) may be used to make logos and images, not modified, subset or converted; Geist Mono (SIL Open Font License 1.1) may be modified. No font file is published.
- **Every tab:** readable on light and dark tabs without relying on `prefers-color-scheme`.
- **No script added** to any page.

## Criteria and weights

| Criterion | Weight |
|---|---|
| Readable at 16 px | 20 |
| Consistent with the site's system (fonts, colours, corners) | 20 |
| Like the owner | 15 |
| Holds in a dark theme without a rule of its own | 15 |
| Recognisable among other tabs | 10 |
| Survives the Android and iOS masks | 10 |
| Cost to make and to keep | 10 |

The owner validated the criteria and the weights before the options were scored. He had already picked M4 on the test page; the scoring checks that choice.

## How the options were compared

- **Research** (private notes): the marks of eleven personal sites in the owner's gallery, none of which replaces the name in its header with a symbol; texts by Rand, Vignelli, Chermayeff & Geismar, Haviv and Bierut; the 2026 favicon set (Evil Martians, January 2026); WCAG 2.2 on non-text contrast and logotypes; Apple, Android and web.dev guidance on icon masks; a static build of the metadata files with Next.js 16.
- **P1 fails the dark tab:** Klein on a dark tab is about 1.5:1.
- **P5 is a scribble at 16 px.**
- **The ligature (M2)** is the one the owner liked most, but it reads as a face in profile; the refinements either tilt it into a "4" or lose the J.

| Option | 16 px 20 | System 20 | Owner 15 | Dark 15 | Distinct 10 | Masks 10 | Cost 10 | Score |
|---|---|---|---|---|---|---|---|---|
| **M4** | 4 | 5 | 4 | 5 | 4 | 5 | 5 | **91** |
| P2a | 5 | 5 | 2 | 5 | 3 | 5 | 5 | 87 |
| P2b | 5 | 5 | 2 | 5 | 3 | 5 | 5 | 87 |
| P3 | 4 | 4 | 3 | 5 | 3 | 4 | 5 | 80 |
| M1 | 4 | 4 | 3 | 5 | 3 | 4 | 5 | 80 |
| M2 | 3 | 4 | 5 | 5 | 4 | 4 | 3 | 80 |
| P2c | 4 | 4 | 2 | 5 | 3 | 5 | 5 | 79 |
| P4 | 4 | 4 | 2 | 5 | 3 | 4 | 4 | 75 |
| P1 | 5 | 5 | 1 | 1 | 2 | 4 | 5 | 68 |
| M3 | 2 | 3 | 3 | 5 | 3 | 4 | 5 | 68 |
| P1b | 4 | 4 | 1 | 4 | 2 | 3 | 5 | 67 |
| P5 | 1 | 2 | 5 | 4 | 2 | 2 | 3 | 53 |

Scores from 1 to 5, out of 100: the sum of score × weight, divided by 5. M4 is set in the site's data font and in lower case, as the home page's introduction opens ("hi."); its two letters are both asymmetric and sit well together, which A and J in capitals did not.

## Decision

**M4.**

### The mark

- **"aj" in lower case, Geist Mono Medium,** in paper `#f4f1e8` on a Klein square `#002fa7`, sharp corners: 9.46:1. The same in both themes.
- **Drawn as outlines,** no font inside; the two letters keep Geist Mono's spacing and are centred on their box.
- **The ligature M2** is kept in the private notes as a direction for a mark of the owner's own.

### Where it appears

- **Not in the header.** The name stays in text, as decided in [0022](0022-header-and-phone-menu.md).
- **Tab icon:** `favicon.ico` at 32 px for old browsers, and `icon.svg`, without a theme rule.
- **Home screens:** an Apple icon of 180 px; a web app manifest with icons of 192 and 512 px and a 512 px maskable icon whose letters fit the central circle. The manifest names the site, sets `display: browser` (the site is not an app) and the paper as background.
- **Theme colour:** the paper of each theme, `#f4f1e8` light and `#151410` dark.
- **Social image:** one 1200 × 630 PNG for both languages: the paper, the mark, the name in Satoshi. Its text alternative is in the page's language. No line under the name until the owner writes one. It is rendered by a browser from the site's fonts, which the ITF licence allows (an image made with the font), and kept in the repository with the script that makes it.
- **Feed:** the Atom `<icon>` is the Apple icon.
- **Addresses** in the social tags start from the site's origin, a placeholder until the domain is chosen: previews only work once the site is online.

### X

- **The owner's X profile** joins GitHub and LinkedIn on the Contact page and in the footer, with the same arrow and the same rules as [0021](0021-page-opening-and-contact.md). The mark is his picture there.

## Consequences

- **Every tab, home screen and shared link shows the same mark,** readable on light and dark tabs, Safari included.
- **Tests** check that each file exists with its size and type, that every page links them, that the manifest is valid JSON with its icons, that the social tags carry an image and its text in the page's language, that X is on the Contact page and in the footer, and that no script is added.
- **The social image is redrawn** when the name or the fonts change, by running its script.
- **Previews** are checked on LinkedIn's Post Inspector once the site has its domain.

## Sources

- Evil Martians, [How to Favicon](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs) (updated January 2026).
- WebKit, [Bug 309949](https://bugs.webkit.org/show_bug.cgi?id=309949).
- W3C, [Understanding Success Criterion 1.4.11: Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- web.dev, [Adaptive icon support in PWAs with maskable icons](https://web.dev/articles/maskable-icon).
- The Open Graph protocol, [ogp.me](https://ogp.me/).
- Paul Rand, [Logos, Flags, and Escutcheons](https://www.paulrand.design/writing/articles/1991-logos-flags-and-escutcheons.html) (1991).
- Indiefoundry, [ITF Free Font Licence](https://www.fontshare.com/licenses/itf-ffl); SIL, [OFL FAQ](https://openfontlicense.org/ofl-faq/).
