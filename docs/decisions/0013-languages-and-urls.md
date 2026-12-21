# 0013. Languages and URLs: `/fr/` and `/en/`, the browser's language at `/`

- Status: Accepted
- Date: 2026-12-20
- Category: technical
- Revisit when: the host is chosen and can redirect by language on the server, a third language is added, or pages need translated addresses

## Context

The site is in French and English. [0012](0012-framework-and-rendering.md) chose a Next.js static export, which has no Proxy and no server redirects: every address must exist as a file. This decision sets the address of each language, what `/` shows, and where the texts live.

## Options considered

Addresses:

| Option | Principle |
|---|---|
| **A1.** A prefix per language | `/fr/…` and `/en/…` |
| **A2.** French at the root | `/…` and `/en/…` |
| **A3.** A subdomain per language | Two sites to host and configure |
| **A4.** One address | Language switched in the browser; one URL holds two contents |

The root address `/`:

| Option | Principle |
|---|---|
| **R1.** Language choice page | A plain page with two links: "Français · English"; every visitor clicks once |
| **R2.** Redirect in the browser only | A script sends to `/fr/` or `/en/`; without JavaScript the page is empty |
| **R2′.** Language choice page with a redirect script | A script sends at once to `/fr/` or `/en/` from the browser's languages; the two links stay as the page's content for anyone the script does not move |
| **R3.** French home at `/` | Only possible with A2 |

Texts:

| Option | Principle |
|---|---|
| **T1.** One text file per language | Typed objects; a missing key fails the build |
| **T2.** A library | next-intl, Lingui or Paraglide |

## Constraints (pass or fail)

| Constraint | A1 | A2 | A3 | A4 |
|---|---|---|---|---|
| Works as a static export | Pass | Pass | Pass, with two builds | Pass |
| Each page has one stable address per language | Pass | Pass | Pass | Fail |

A4 is out.

## Criteria, in order of importance

1. **Correct for people and search engines.** `lang` on every page, `hreflang` links between versions, no page under two addresses.
2. **Works without JavaScript.** R2 leaves a visitor without JavaScript, and crawlers that do not run it, on an empty page; R1 and R2′ do not.
3. **No step before the content.** R1 puts a screen with no content between a recruiter and the site. Language selector guidance advises detecting the language first and showing a choice only as a fallback. R2′ and R3 meet this; R1 does not.
4. **Simple.** Two languages do not need a library; A3 doubles the hosting.
5. **Room for a server redirect later**, done by the host once it is chosen.

A1 treats both languages the same and is the layout Next.js documents. A2 makes French the default and English second, and moving to A1 later would change every address. A choice page fits A1 and matches Google's guidance: a language selector page is the intended target of `hreflang="x-default"`. R2′ keeps that page and removes the click.

## Decision

**A1, R2′ and T1.**

- Every page lives under `app/[lang]/`, with `generateStaticParams` returning `fr` and `en`. The build writes `out/fr/…` and `out/en/…`.
- `/` is a plain page with two links, "Français" and "English", each with its own `lang`. It is the `x-default` of every page.
- A short inline script on `/` reads `navigator.languages` in order: the first French entry sends to `/fr/`, the first English entry to `/en/`, anything else to `/en/`. It uses `location.replace`, so `/` does not stay in the history and the back button leaves the site. Without JavaScript, the two links are the page.
- No other page redirects: a visitor on `/fr/…` or `/en/…` stays there, and the language switch in the navigation is the only way to change.
- Each page declares its other language with `<link rel="alternate" hreflang>`. The language switch in the navigation links to the same page in the other language.
- `<html lang>` comes from the segment, so `/fr/` pages say `fr` and `/en/` pages say `en`. The choice page has its own root layout. That Next.js accepts this layout in a static export is checked by the first build.
- Texts: `fr.ts` and `en.ts`, the English file typed from the French one, so a missing or extra key fails `tsc`.
- A redirect on the server by `Accept-Language` may replace the script once the host is chosen, in the hosting record.
- Page addresses use the same segments in both languages; translated segments can be decided when pages exist.
- [0020](0020-default-language-and-addresses.md) replaces the choice by the browser's language at `/` (English for everyone) and gives each page an address in each language.

## Consequences

- A first visit through `/` loads one small page before the home page. Links shared from the site point to `/fr/…` or `/en/…` directly.
- The inline script must be allowed by the content security policy when one is set (by its hash).
- No i18n library to keep up to date.
- A test checks that both text files have the same keys and that every page has its `hreflang` pair. Another checks the script's choice for `fr-FR`, `en-GB`, `de-DE` and an empty list.

## Sources

- Next.js, [Internationalization](https://nextjs.org/docs/app/guides/internationalization): `app/[lang]`, dictionaries, `generateStaticParams`.
- Next.js, [Static exports](https://nextjs.org/docs/app/guides/static-exports): no Proxy or redirects.
- Next.js, [Route groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups): multiple root layouts.
- Google Search Central, [How x-default can help you](https://developers.google.com/search/blog/2023/05/x-default) (2023): a language selector as `x-default`.
- Smashing Magazine, [Designing a perfect language selector UX](https://www.smashingmagazine.com/2022/05/designing-better-language-selector/) (2022).
- Google Search Central, [Localized versions of your pages](https://developers.google.com/search/docs/specialty/international/localized-versions): `hreflang` and `x-default`.
- W3C, [Understanding SC 3.1.1 Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html).
