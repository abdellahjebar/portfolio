# 0001. Typography: Geist Mono, Satoshi and Zodiak

- Status: Accepted, amended by [0004](0004-typography-roles.md) (title role) and [0015](0015-design-tokens-and-fonts.md) (build without the ITF fonts)
- Date: 2026-12-19
- Category: design
- Revisit when: the page structure (grid, spacing and type scale) is decided, or a font fails a real-page test

## Context

The portfolio is read mostly as text: names, roles, case studies, decisions. Its identity is meant to be precise and calm, a "mathematically clean" system with a little ease. Typography carries most of that identity, because the site uses no decorative images.

Three roles need a typeface:

- titles, labels, numbers and navigation;
- long reading text;
- occasional announcements and quotes.

## Options considered

About twenty families were rendered and measured (stroke contrast, x-height, cap height and stem thickness), among them:

- **Sans:** Satoshi, Geist Sans, General Sans, Switzer, Inter, Hanken Grotesk and Host Grotesk.
- **Mono:** Geist Mono, JetBrains Mono, Fragment Mono and DM Mono.
- **Serif:** Zodiak, Instrument Serif, Newsreader, Geist Serif, Sentient, Erode, Gambarino, Boska, Fraunces, Playfair, Bodoni Moda and Libre Caslon Display.

## Criteria, in order of importance

1. Fit with the intended identity, judged on rendered specimens.
2. Metric compatibility between the paired families, so that they share one line without visible jumps.
3. Licence: the files must be usable on a public site, and the repository is public.
4. Variable font files, so that weights can be fine-tuned.

## Decision

| Role | Font | Licence | In this repository |
|---|---|---|---|
| Titles and labels | Geist Mono | SIL OFL 1.1 | yes |
| Reading text | Satoshi | ITF Free Font License 2.0 | no, fetched at build |
| Announcements and quotes | Zodiak | ITF Free Font License 2.0 | no, fetched at build |

Measured pairing between Geist Mono and Satoshi:

- Cap heights differ by 0.8 %.
- The x-height of Geist Mono is 9.5 % higher.
- At weight 400, the stem of Geist Mono is 26 % thicker.

Calibration that follows from these measurements:

- Geist Mono is scaled by 0.913 on lower case (`font-size-adjust: 0.484`).
- Satoshi is set at weight 350 where 400 would be used, to balance the stroke.

## Consequences

- **Licence:** the ITF licence allows serving Satoshi and Zodiak from the site, but not publishing their files in a public repository, subsetting them or converting them. A script will download them from the official source at build time and check their checksums. A CI check will fail if one of these files is ever committed.
- **Build safety:** the build must not break when the ITF files are missing. A fallback font is used instead. *Replaced by [0015](0015-design-tokens-and-fonts.md): the build stops when a font is missing or has changed, so the site never ships with a fallback font by mistake.*
- **Restraint:** a third typeface is a cost. Zodiak is limited to announcements and quotes.

## Sources

- [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/)
- [ITF Free Font License (Fontshare)](https://www.fontshare.com/licenses/itf-ffl)
- [MDN: font-size-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust)
