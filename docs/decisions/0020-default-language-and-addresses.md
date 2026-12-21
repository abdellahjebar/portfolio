# 0020. Default language and addresses: English at `/`, page addresses in each language

- Status: Proposed
- Date: 2026-12-21
- Category: technical
- Revisit when: the host can redirect on the server, a third language is added, or many French readers arrive through `/` and leave
- Supersedes: in [0013](0013-languages-and-urls.md), the choice by the browser's language at `/` (R2′) and the same page segments in both languages

## Context

Decision [0013](0013-languages-and-urls.md) set the prefixes `/fr/` and `/en/`, and a root page `/` whose script sends each visitor to the browser's language. It left the page segments the same in both languages until pages existed.

The pages now exist: Projects, Writing, Practices, About, Colophon and Contact ([0017](0017-navigation.md)). The owner wants the site to greet every visitor in English, whatever the browser's language, with French one click away.

This decision sets what `/` does and the address of each page in each language.

## Options considered

Arrival at `/`:

| Option | Principle |
|---|---|
| **R2′.** The browser's language (0013) | A script sends French browsers to `/fr/`, the others to `/en/` |
| **E1.** English for everyone | `/` sends every visitor to `/en/`, by an HTML redirect |
| **E2.** English at the root | English pages without a prefix (`/projects/`), French under `/fr/` |

Page segments:

| Option | Example |
|---|---|
| **S1.** In each language | `/en/projects/` and `/fr/projets/` |
| **S2.** English in both | `/en/projects/` and `/fr/projects/` |
| **S3.** French in both | `/en/projets/` and `/fr/projets/` |

## Constraints (pass or fail)

| Constraint | R2′ | E1 | E2 |
|---|---|---|---|
| Every visitor first sees English | Fail | Pass | Pass |
| Works without JavaScript | Fail: without it, a choice page | Pass | Pass |
| Keeps the prefixes of 0013, so every page has one address per language with its language in it | Pass | Pass | Fail |

Every segment option works in a static export: a dynamic segment lists, at build time, the pairs of language and page that exist.

## Criteria, in order of importance

1. **The site greets in English**, as the owner wants.
2. **Every reader reaches their language in one click**, from any page.
3. **Simple and robust:** no script where HTML does it, nothing that needs a server.
4. **Readable addresses:** an address reads in the language of its page.

## How the options were compared

- **Search engine guidance.** Google advises against redirecting visitors automatically by their perceived language, since it can keep readers and crawlers from the other versions. It recommends a link to each language version, the `hreflang` annotations and `x-default` for the page shown to unmatched languages. It requires no special addresses, and notes that readers like to recognise from the address where they are.
- **Accessibility.** A redirect after a delay fails WCAG (failure F41); an immediate redirect (delay 0) does not.
- **The current site.** `/` is the only page with a script, which a content security policy would have to allow by its hash (0013).

## Decision

**E1 and S1.**

### Arrival

- **`/` sends every visitor to `/en/`** with `<meta http-equiv="refresh" content="0; url=/en/">`, and declares `/en/` as its canonical address. The page keeps two links, "English" and "Français", each with its own `lang`, for any browser that does not follow the redirect.
- **The language script of 0013 is removed**, with its test. No page of the site runs a script to choose the language.
- **`x-default` of every page is its English version.**
- A redirect on the server (status 301 or 308) may replace the HTML redirect once the host is chosen, in the hosting record.

### Addresses

| Page | English | French |
|---|---|---|
| Projects | `/en/projects/` | `/fr/projets/` |
| Writing | `/en/writing/` | `/fr/ecrits/` |
| Practices | `/en/practices/` | `/fr/pratiques/` |
| About | `/en/about/` | `/fr/a-propos/` |
| Colophon | `/en/colophon/` | `/fr/colophon/` |
| Contact | `/en/contact/` | `/fr/contact/` |

- **Segments without accents**, in lower case, words joined by hyphens, so an address can be typed and read aloud.
- **One table in the code** gives each page its segment in each language. The navigation, the language switch, `hreflang` and the list of pages to build all come from it.
- **One dynamic route**, `app/[lang]/[page]`, builds exactly the pairs of the table, and no other (`dynamicParams = false`).
- **Addresses are stable once published.** Changing a segment later needs a redirect from the old address.

## Consequences

- **A French reader who arrives through `/` sees English first** and switches with FR / EN at the top. Links shared for a French audience point to `/fr/…` directly.
- **0013 gets a note** pointing here for the arrival and the segments; its prefixes, its `<html lang>` and its text files stay.
- **No inline script left**, so the content security policy needs no hash for it.
- **Articles** (a project, a piece of writing) will live one level below, `/en/projects/<entry>/` and `/fr/projets/<entry>/`, with their own segment per language, decided with the article model.
- **Tests** check that every page has a unique segment in each language, that every built page declares its pair and `x-default`, and that `/` leads to `/en/` without JavaScript.

## Sources

- Google Search Central, [Managing multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) and [Localized versions of your pages](https://developers.google.com/search/docs/specialty/international/localized-versions).
- W3C, [Failure F41: using meta refresh to reload the page or redirect after a time-out](https://www.w3.org/WAI/WCAG22/Techniques/failures/F41).
- MDN, [`<meta http-equiv="refresh">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/http-equiv).
