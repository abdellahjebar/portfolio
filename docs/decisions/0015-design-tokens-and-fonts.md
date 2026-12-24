# 0015. Design tokens and fonts: CSS tokens only, fonts fetched and checked at build

- Status: Accepted
- Date: 2026-12-21
- Amended: 2026-12-21 ([#48](https://github.com/abdellahjebar/portfolio/issues/48)), states that it replaces the build-safety consequence of [0001](0001-typography.md); 2026-12-24 ([#155](https://github.com/abdellahjebar/portfolio/issues/155)), the CI no longer keeps the fonts in a cache
- Category: technical
- Revisit when: a second consumer needs the tokens (a design tool, an app, an email template), ITF changes its licence or stops the download, or the build host cannot reach Fontshare

## Context

Decisions [0001](0001-typography.md) to [0011](0011-responsive-and-input.md) and [0014](0014-motion.md) fix every value of the visual identity: colours in both themes, fonts and weights, sizes, spaces, grid and motion. The site uses Tailwind CSS 4 ([0012](0012-framework-and-rendering.md)). This decision sets how those values become code: where the tokens live, what Tailwind may generate beside them, and how the fonts reach the site.

[0001](0001-typography.md) keeps Satoshi and Zodiak out of the repository and says they are "fetched at build", without saying from where. Both are under the ITF Free Font License 2.0 (17 August 2026). Geist Mono is under the SIL OFL 1.1 and ships as the `geist` npm package.

## Options considered

Where the tokens live:

| Option | Principle |
|---|---|
| **J1.** CSS only | The tokens are CSS variables in Tailwind's `@theme`; this file is the single source |
| **J2.** JSON, then CSS | The tokens are a JSON file in the W3C Design Tokens format (DTCG 2025.10); Style Dictionary generates the CSS |

What Tailwind generates beside the tokens:

| Option | Principle |
|---|---|
| **D1.** Keep the defaults | Tailwind's palette, radii, shadows and spacing stay available next to the tokens |
| **D2.** Tokens only | `--*: initial` removes every default; only the tokens produce classes; spaces are the named steps of [0009](0009-spacing-scale.md) |
| **D3.** Tokens only, with any multiple of 4 px for spaces | As D2, but `--spacing: 0.25rem` keeps `p-1`, `p-5`, `p-7`… |

How Satoshi and Zodiak reach the site:

| Option | Principle |
|---|---|
| **P1.** Download at build, checked | A script downloads the official files from Fontshare and checks their SHA-256 against values in the repository; the CI keeps them in a cache |
| **P2.** Private copy | The files sit in a private repository that the CI reads with a token |
| **P3.** Fontshare API | Each visitor's browser loads the fonts from Fontshare's servers |

## Constraints (pass or fail)

| Constraint | P1 | P2 | P3 |
|---|---|---|---|
| Font files never in a public place (ITF licence, section 02) | Pass | Pass | Pass |
| Font files served unmodified: no subsetting, no format conversion (sections 02 and 05) | Pass | Pass | Pass |
| No request to a third party from the visitor's browser | Pass | Pass | Fail |

P3 is out. It also comes "at its own risk", with no guarantee of availability (licence, section 06).

## Criteria, in order of importance

1. **The records cannot be bypassed by accident.** A class that contradicts a record, such as `rounded-lg` against [0005](0005-corners.md) or `bg-red-500` against [0002](0002-colour.md), should not exist. D2 removes them; D1 keeps them. D3 keeps spaces that [0009](0009-spacing-scale.md) does not list.
2. **One source, checked by tests.** The tests compare the tokens with the records: contrasts, sizes, multiples of 4 and 28, durations and curves.
3. **Simple.** One person maintains the site, and the CSS is the only consumer of the tokens. DTCG is a format for exchanging tokens between tools; J2 adds a generator and a build step with nothing to exchange with.
4. **A build that fails loudly.** A changed or missing font must stop the build, never ship a fallback silently. P1 and P2 both check the files.
5. **Few moving parts.** P2 adds a repository and a secret; P1 depends on Fontshare only when the cache is empty.

Tested on a build of the site:

- Fontshare's download link (`api.fontshare.com/v2/fonts/download/<font>`) works from a script and returns the same files, byte for byte, as a download made in December. Satoshi Variable is 42.6 KB, Zodiak Variable 37.4 KB.
- `next/font/local` serves the file unchanged (same SHA-256), preloads it, and writes a fallback `@font-face` on Arial with `size-adjust` and ascent, descent and line-gap overrides, which limits the layout shift when the font arrives.
- With `@theme { --*: initial; … }`, `rounded-lg` and `bg-red-500` produce no CSS; only classes backed by a token do (`text-ink`, `bg-paper`, `font-text`).

## Decision

**J1, D2 and P1.**

Tokens:

- One file, `app/styles/tokens.css`, imported after Tailwind. It starts with `--*: initial`, then declares the tokens of the records with their names. Inside `@theme`, a name takes Tailwind's namespace where one exists: `--space-2` becomes `--spacing-2` (class `p-2`), `--step-4` becomes `--text-step-4` (class `text-step-4`). Tokens with no Tailwind namespace, such as durations, the grid and the measure, stay plain CSS variables.
- Colours have one level of role names, as in [0002](0002-colour.md) and [0006](0006-dark-theme.md): paper, surface, ink, muted, accent for text, accent fill, rules. The dark values replace them under `prefers-color-scheme: dark`.
- Spaces are only the named steps of [0009](0009-spacing-scale.md): 1, 2, 3, 4 and 6 (4 to 24 px), `rhythm-1`, `rhythm-2` and `section`. `p-5` does not exist.
- Arbitrary values such as `p-[13px]` remain possible in Tailwind; a lint rule against them can be added later.

Fonts:

- `scripts/fetch-fonts.mjs` downloads the Satoshi and Zodiak archives from Fontshare, extracts the variable WOFF2 files unchanged into `fonts/` (ignored by git), and checks each file's SHA-256 against `scripts/fonts.json`. A wrong checksum fails, so a new version of a font is a deliberate change of that file. Files already present with the right checksum are not downloaded again. No new dependency: the archive is read with Node's `zlib`.
- `npm run build` runs the script first. In CI, `actions/cache` kept `fonts/` until 24 December 2026; since then each machine downloads them, because anyone who can open a pull request can read a cache.
- `next/font/local` loads the files, with the weight ranges the records need (350 to 500, and 370 to 470 in the dark theme). Geist Mono comes from the `geist` package. All three are served from the site itself, with `font-display: swap` and the fallback metrics Next.js generates.
- Upright styles only for now. Italics are added when content needs them (about 44 KB each).
- The guard that rejects ITF font files in the repository stays.

## Consequences

- **Replaces the build-safety consequence of [0001](0001-typography.md)**, which kept the build going with a fallback font when the ITF files were missing. The build now stops instead: a missing or changed font is caught before deployment, never shipped as a fallback by mistake.
- No Tailwind class can contradict the records on colour, corners, shadows or spaces; a new value means changing the tokens file and its record.
- Tokens keep the names of the records, so the tests read the CSS and compare it with the tables of the records directly.
- The site sends no request to Fontshare or any other font service.
- The build needs Fontshare each time the fonts are not on the machine: on every run in CI, where a passing fault is tried again. If Fontshare stops the download, P2 becomes the fallback.
- The host that builds the site (hosting record) must run the same script.
- If a design tool needs the tokens one day, J2 can be added by generating the JSON from the same names.

## Sources

- Indian Type Foundry, ITF Free Font License 2.0 (17 August 2026), read in the official archives of Satoshi and Zodiak; [Fontshare licence page](https://www.fontshare.com/licenses/itf-ffl).
- Tailwind CSS, [Theme variables](https://tailwindcss.com/docs/theme): namespaces and `--*: initial`.
- Design Tokens Community Group, [Design Tokens Format Module 2025.10](https://www.designtokens.org/tr/2025.10/) and the [announcement of the first stable version](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/) (2025).
- Next.js, [Font](https://nextjs.org/docs/pages/api-reference/components/font): `next/font/local`, `adjustFontFallback`.
- Chrome for Developers, [Framework tools for font fallbacks](https://developer.chrome.com/blog/framework-tools-font-fallback): `size-adjust` and metric overrides.
