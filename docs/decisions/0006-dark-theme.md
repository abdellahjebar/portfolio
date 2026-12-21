# 0006. Dark theme: automatic, same warm hue

- Status: Accepted (provisional)
- Date: 2026-12-20
- Amended: 2026-12-21 ([#48](https://github.com/abdellahjebar/portfolio/issues/48)), dark weights restated from the light weights of [0001](0001-typography.md)
- Category: design
- Revisit when: the page structure is decided, when real pages with screenshots exist, or if readers ask for a manual switch

## Context

The light theme is decided: Papier clair, an ink of the same warm hue, and a single Klein blue accent ([0002](0002-colour.md)). Some people read in a dark theme, by comfort, at night or because of a visual impairment. The pull request template already asks for every interface change to be checked in both themes.

Three questions follow: whether to offer a dark theme, how it is switched on, and which colours it uses.

## Options considered

**Whether to offer it**

- **No dark theme**, like a printed magazine. Simplest, but it leaves out people who read in a dark theme.
- **A dark theme.** For long reading, a light theme performs better for people with normal vision, especially at night. Nielsen Norman Group still recommends letting people choose, for preference and for some visual impairments.

**How it is switched on**

- **Automatic:** the site follows the system setting (`prefers-color-scheme`). Pure CSS, no script, no flash of the wrong theme on load, nothing to store.
- **A manual switch**, with three states (system, light, dark). It needs a small script in the page head and a stored choice. Apple advises against an in-app appearance setting, because the person has already chosen in the system; Lea Verou (2026) reaches the same conclusion for most websites.

**Which colours**

- **An inversion** of the light theme, or neutral greys: rejected by Apple and Material, and greys would break the single warm hue.
- **A dedicated palette in the same hue**, rendered on the test page next to the light theme. Screenshots are in [`assets/0006`](assets/0006/).

## Criteria, in order of importance

1. Coherence with the decided identity: same hue, same rules, same restraint.
2. Comfortable reading: no pure black or pure white, contrast high but not glaring.
3. Respect for the reader's own setting.
4. The simplest implementation that works: no script if CSS is enough.

## Decision

A dark theme, switched on automatically by the system setting, with no manual switch.

Its palette keeps the warm hue of the light theme (OKLCH hue 91.6°) and changes only the lightness:

| Token | Light | Dark | Dark contrast on the background |
|---|---|---|---|
| Background (paper) | `#F4F1E8` | `#151410` | — |
| Raised surface | `#ECE8DB` | `#1E1D19` | — |
| Ink | `#1B1A17` | `#E0DED7` | 13.69:1, APCA Lc −86 |
| Muted | `#4A463E` | `#B1AEA6` | 8.32:1 |
| Accent for text | `#002FA7` | `#96B7F8` | 9.15:1, APCA Lc −63 |
| Accent fill | `#002FA7` | `#002FA7` | text on it `#F4F1E8`, 9.46:1 |

Rules that come with it:

- **No pure black, no pure white.** Light text on pure black glows and blurs at the edges (halation).
- **Ink under the dark-theme ceiling.** In a dark theme the pupil widens, and the APCA team is testing Lc −85 to −90 as a maximum for text. The ink sits at Lc −86.
- **Klein in two forms.** Saturated blue text on a dark background is harder to focus on and lowers acuity in small studies, so links and accents in text use a lightened, less saturated Klein. Where Klein is a fill, such as a label, the true Klein stays in both themes, with light text on it. The large flat of the curtain footer and the selection take the light blue with dark text instead ([0017](0017-navigation.md), [0018](0018-site-defaults.md)).
- **Lighter weights in the dark theme.** Light text on dark looks bolder (the irradiation illusion). The variable fonts are set about 30 units lighter: reading text 320 instead of 350 ([0001](0001-typography.md)), titles 470 instead of 500, Geist Mono and Zodiak 370 instead of 400. The values are tuned by eye and stay provisional.
- **Hierarchy by lightness.** A raised surface is slightly lighter than the background. There are no shadows, as in the light theme.
- **Rules follow the ink**, so their two strengths carry over unchanged.

## Consequences

- **Implementation:** the colours are tokens with a light and a dark value, through the CSS `light-dark()` function and `color-scheme: light dark` (Baseline widely available since May 2024). Native controls such as scrollbars follow.
- **Screenshots in case studies** exist in a light and a dark version, served with `<picture>` and `prefers-color-scheme`. Dimming a single image with a filter is not used: it makes images less legible.
- **The true Klein fill has low contrast with the dark surface** (1.58:1). This is acceptable for a decorative label whose text carries the meaning (9.46:1), but a Klein fill must never be the only cue of a state or a boundary.
- **A manual switch is set aside.** A new record can add one if readers ask for it.
- **The palette is provisional**, like the light theme, and is confirmed with the page structure.

## Sources

- [Dark mode vs. light mode (Nielsen Norman Group)](https://www.nngroup.com/articles/dark-mode/)
- [Dark mode toggles (Lea Verou, 2026)](https://lea.verou.me/blog/2026/dark-mode-toggles-2/)
- [Dark-light toggle (Bitstorm, 2026)](https://bitstorm.org/weblog/2026-8/dark-light-toggle.html)
- [Dark Mode (Apple Human Interface Guidelines)](https://developer.apple.com/design/human-interface-guidelines/dark-mode)
- [Dark theme (Material Design 2)](https://m2.material.io/design/color/dark-theme)
- [Inclusive dark mode (Smashing Magazine, 2025)](https://smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/)
- [Light text on dark and APCA polarity (Myndex)](https://gist.github.com/Myndex/c30dba273aa5eca426ad9f5200917c9d)
- [Accommodation with blue text on black (Mingers, Ernst-Abbe-Hochschule Jena, thesis abstract)](https://www.eah-jena.de/fileadmin/user_upload/projecte/augenoptik/Dokumente_Abstracts_Flyer/maOP23_Mingers.pdf)
- [Chromostereopsis in conversational interfaces (arXiv 2503.03968, preliminary report)](https://arxiv.org/abs/2503.03968)
- [Adjusting perceived type weight for dark mode (nerdy.dev)](https://nerdy.dev/adjust-perceived-typepace-weight-for-dark-mode-without-layout-shift)
- [light-dark() (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark)
- [prefers-color-scheme (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)
- [Images in dark mode (Sara Soueidan)](https://www.sarasoueidan.com/newsletter/issue-2025-10-31/)
