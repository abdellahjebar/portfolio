# 0002. Colour: Papier clair background with a single Klein blue accent

- Status: Accepted (provisional), amended by [0025](0025-home-page.md) (a Klein square on the home page from 40 rem)
- Date: 2026-12-19
- Category: design
- Revisit when: the structure and the dark theme are designed, or the palette is seen on real pages and phones

## Context

The identity is a calm, text-first page with one signal colour. Two questions were settled separately:

- the background;
- the accent: its hue, and how much of the page it covers.

The evidence on colour psychology is weak. Controlled studies link blue to competence in some contexts, not to "trust" in general. The better-supported finding is fit: a colour should feel right for whoever it represents. So the choice optimises for coherence, distinctiveness and legibility, not for an assumed emotional effect.

## Options considered

**Background.**

- Matte saturated colours (brick, ultramarine, mustard, sage, rose, fir green), with and without visible grain: rejected after viewing.
- Four warm off-whites:
  - Papier clair `#F4F1E8`;
  - Lin `#EFE7D6`;
  - Sable `#E9DFC9`;
  - Crème chaude `#F6EFD9`.

**Accent.** WCAG 2 contrast, measured on `#F4F1E8`:

| Accent | Hex | On background | Against ink text |
|---|---|---|---|
| Klein blue | `#002FA7` | 9.46:1 | 1.63:1 |
| Fir green | `#1A5E47` | 6.80:1 | 2.27:1 |
| Electric blue | `#2130FF` | 6.34:1 | 2.43:1 |
| Brick | `#B5482B` | 4.74:1 | 3.25:1 |
| Vermilion | `#C8371D` | 4.63:1 | 3.33:1 |
| Signal orange | `#D93200` | 4.22:1 (fails AA for text) | 3.65:1 |
| No accent | — | — | — |

## Criteria, in order of importance

1. Legibility: WCAG 2.2 AA (4.5:1) for text in the accent colour.
2. Visibility in use. On a side-by-side test page, Klein blue stood out in numbers, links and the active menu item. Fir green blended into the text.
3. Distinctiveness from the reference that inspired the direction (Codrops Museum of Motion, electric blue `#2130FF`).
4. A story that can be told: International Klein Blue, Yves Klein, formula filed in France in 1960.

## Decision

| Token | Value | Contrast on background |
|---|---|---|
| Background | `#F4F1E8` (Papier clair) | — |
| Ink | `#1B1A17` | 15.41:1 |
| Muted text | `#4A463E` | 8.31:1 |
| Accent | `#002FA7` (Klein blue) | 9.46:1 |

**Role of the accent: functional.** It is used only for:

- markers (numbers, dates, labels);
- links;
- active states (current page, hover).

It never fills large areas, and no second accent colour is allowed.

## Consequences

- **Links are always underlined.** Klein blue reaches only 1.63:1 against the ink text, below the 3:1 that technique G183 asks for when colour alone distinguishes a link. Every dark accent tested had the same problem, so the rule does not depend on the hue.
- **Dark theme:** Klein blue is not legible on a dark background. A dark theme will need a separate, lighter `accent-text` token.
- **Accepted risk:** blue is common in technology brands. Klein is deeper and more violet than the default link blue (`#0000EE`) and than start-up blues, and keeping it rare reduces the risk.
- **Fir green**, the author's favourite colour, is not used, because the system allows a single accent.

## Sources

- [W3C, technique G183](https://www.w3.org/WAI/WCAG22/Techniques/general/G183)
- [W3C, failure F73](https://www.w3.org/WAI/WCAG21/Techniques/failures/F73)
- [Labrecque & Milne, "Exciting red and competent blue"](https://link.springer.com/content/pdf/10.1007/s11747-010-0245-y.pdf)
- [Wikipedia, International Klein Blue](https://en.wikipedia.org/wiki/International_Klein_Blue)
