# 0024. How articles are written and built

- Status: Proposed
- Date: 2026-12-22
- Category: technical
- Amends: [0023](0023-article-layout.md) (code on the paper with a rule, not on the surface colour)
- Revisit when: @next/mdx stops following Next.js, a local plugin no longer loads under Turbopack, the articles outgrow a hand-written index (content-collections is the next step), or search is wanted

## Context

Projects and Writing are told as articles, laid out as in [0023](0023-article-layout.md): an opening picture, text in a narrow column, pictures in three widths with captions, notes in the margin, quotes, code, the date and subjects, then the previous and next articles. Every article exists in French and in English ([0013](0013-languages-and-urls.md)).

The site is a static export with no server ([0012](0012-framework-and-rendering.md)), built by Turbopack. Client code stays at the leaves ([0016](0016-code-structure.md)), and each page has a budget of 200 KB of JavaScript, about 139 KB already used. The owner writes alone, in git, through reviewed pull requests.

This record sets how an article is written, checked and built; what its code blocks look like; its address in each language; and its feed.

## Options considered

| Part | Options |
|---|---|
| Compiler | **@next/mdx**; next-mdx-remote and its fork next-mdx-remote-client; @mdx-js/mdx alone; Markdoc; unified alone; Fumadocs MDX; mdx-bundler |
| List of articles | **A typed index in the project**; content-collections; Velite; Contentlayer and contentlayer2 |
| Editing | **Files in git**; a git-based CMS (Keystatic, TinaCMS, Decap or Sveltia, Outstatic) |
| Code block | **A: the paper and a 1 px rule**; B: the surface colour; C: B with line numbers; D: A with a file bar, line numbers and a copy button |
| Its scrollbar | The browser's; **as the page's (0018)**; a thin one; none, long lines wrapped |
| Article address | Shared by both languages; **translated** |
| Feed | **The full article**; a summary |

## Constraints (pass or fail)

- **Static export under Turbopack**, no server.
- **No JavaScript added by an article** and no `'use client'` outside `src/components`.
- **Every part of the 0023 layout can be written.**
- **Nothing overflows** from 320 px, at text 200 % and zoom 400 % ([0011](0011-responsive-and-input.md)).
- **Maintained:** a release in 2026 and no open security fix left waiting.

| Compiler or layer | Static, Turbopack | No script | Maintained |
|---|---|---|---|
| @next/mdx | Pass | Pass | Pass (released with Next.js) |
| next-mdx-remote | Pass | Pass | Fail (archived, February 2026) |
| next-mdx-remote-client | Pass | Pass | Pass (one maintainer, breaking betas) |
| mdx-bundler | Pass | Pass | Fail (nothing since March 2025, a security fix waiting) |
| Contentlayer, contentlayer2 | Fail (open Turbopack issues) | Pass | Fail |
| Velite | Fail (production builds under Next 16, issue #408) | Pass | Pass |
| Markdoc, Fumadocs MDX, unified, content-collections | Pass | Pass | Pass |

A git-based CMS fails no constraint, but adds an editor, an account and a service for one author who already writes in git.

## Criteria, in order of importance

1. **Fits the rules already set:** static, no script, the layers of 0016, strict types.
2. **Few moving parts,** maintained.
3. **Pleasant to write in:** plain Markdown first, components only where Markdown has no word.
4. **Tested like code:** a wrong article fails the build or a test, never the reader.

## How the options were compared

- **Research.** The state of each tool's repository on 22 December 2026; the next.js MDX guide; nine practitioners of the owner's gallery (Lee Robinson, Guillermo Rauch, Josh Comeau, Maggie Appleton, Paco Coursey, Rauno Freiberg, Emil Kowalski, Frank Chimero, Jake Lazaroff); the feeds of 39 engineering blogs, product sites and people.
- **Code block test.** Four variants on a copy of the site, with Shiki's GitHub themes, measured for contrast on both themes and at every width of 0011; then four scrollbars for the chosen variant.
- **Prototype.** A throwaway branch (`spike/articles`, never merged) with two articles in both languages using every part of 0023, run through the whole test suite and CI: Chromium, Firefox and WebKit on a computer, Chromium and WebKit on phones.

What they showed:

- **@next/mdx fits the rules already set.** Each article becomes a module that Next.js renders as a Server Component; the HTML is written at build time. On the prototype an article page loads exactly the JavaScript of any other page (139.5 KB).
- **Lee Robinson and Guillermo Rauch** use @next/mdx with components shared by their articles; **Josh Comeau** recommends it for a new blog. Only **Maggie Appleton** checks her articles against a schema, with Zod; no Next.js site of the gallery does by default. The typed index adds that.
- **Turbopack takes plugins as strings.** A plugin written for the project loads only when given by its absolute path; a relative path fails the build.
- **Prettier rewrote the code inside articles** (it broke a long line). It must leave embedded code as written.
- **Code on the surface colour fails contrast:** GitHub's keyword red is 4.37:1 on `#ECE8DB`. On the paper the lowest colour is 4.74:1 in light and 5.79:1 in dark.
- **The browser's scrollbar** under a code block is grey, rounded and has arrows: it is not the page's. MDN and Adrian Roselli advise against thin or hidden scrollbars, which hide that there is more to the right and are hard to catch; wrapping lines changes the shape of the code.
- **Translated addresses:** Google accepts words of each language in an address; what links the versions is hreflang, which the site already writes. Page names are translated since [0020](0020-default-language-and-addresses.md) (`/fr/ecrits/`, `/en/writing/`); an English article name after a French page name would break that rule.
- **Feeds split by purpose:** engineering blogs that share what they know give the full article (Cloudflare, GitHub, Netflix, Meta, Dropbox, Slack, AWS, Mozilla, Airbnb, GitLab, Martin Fowler; Jake Lazaroff, Frank Chimero, Julia Evans, Simon Willison); product and marketing sites give a summary to bring readers to the site (Vercel, Figma, web.dev, Stripe; Josh Comeau, who sells courses). This site sells nothing.
- **WebKit** gives media queries the width without a classic scrollbar: when scrollbars are always shown, its 12 columns start at 1292 px instead of 1280 px. The whole page switches together; the tests read the layout the browser applies.

## Decision

### Writing

- **One folder per article** in `content/articles/<id>/`: `fr.mdx`, `en.mdx` and its pictures. The folder's name is the article's identifier, shared by both languages.
- **MDX compiled by @next/mdx** at build time. The frontmatter, in YAML, gives `title`, `slug`, `summary`, `date`, `subjects` and, when there is one, the opening picture's `cover.alt` (the picture is `cover.png`).
- **A typed index** (`src/content/articles.ts`) lists the articles, checks each frontmatter with Zod, checks that each article exists in both languages and that no two share a slug in a language, and sorts them by date. Pages, previous and next links and feeds all read it.
- **A closed vocabulary:** Markdown, and one component, `Figure`, in `column`, `wide` or `full`, with one picture or two side by side. Any other component, raw HTML or another width stops the build with the file and the line.
- **Notes are ordinary Markdown footnotes** (`[^1]`); a plugin moves each one next to the paragraph that calls it, as 0023 places it.
- **Prettier leaves the code inside articles as written.**

### Code

- **Code block A:** Geist Mono at 14 / 28 px on the paper, inside a 1 px soft rule, coloured at build time by Shiki with GitHub's light and dark themes, following the system's theme. No copy button, no file bar, no line numbers. It scrolls sideways inside itself, can be reached and scrolled with the keyboard, and shows the focus ring.
- **Its scrollbar is the page's ([0018](0018-site-defaults.md)):** 12 px, sharp, no arrows, the site's colours.

### Addresses

- **Translated:** `/fr/ecrits/<French slug>/` and `/en/writing/<English slug>/`. The two versions are linked by the folder's identifier, for hreflang and the language switch.

### Feed

- **The full article, one feed per language:** `/fr/feed.xml` and `/en/feed.xml`, in Atom, with the summary.
- **Announced in every page** of its language, so a feed reader finds it from the site's address.
- **Each entry keeps an identifier built on the folder's name,** not the address, so a renamed slug never shows an old article as new.
- **Full addresses for links and pictures; code without colours; notes after their paragraph.**

### Later

- **No search** for now. To revisit when there are enough articles for it to help.

## Consequences

- **[0023](0023-article-layout.md) is amended:** code sits on the paper with a 1 px rule, not on the surface colour.
- **New dependencies:** @next/mdx, @mdx-js/loader, @mdx-js/react, remark-frontmatter, remark-mdx-frontmatter, remark-gfm, Shiki and Zod, all used at build time only.
- **Two plugins written for the project** (`mdx/`): the closed vocabulary, and the notes placed beside their paragraph. They are given to Turbopack by absolute path.
- **`src/mdx-components.tsx`,** required by Next.js at the root of `src/`, becomes its own element in the layers of [0016](0016-code-structure.md): it may import components only.
- **Writing an article is a pull request** like any other: types, lint, format, build, size and browser tests.
- **Tests** check, at the widths of 0011: the text and code in the narrow column; the three picture widths; the notes and the date in the margins from 80 rem; the code block's keyboard scrolling, focus ring and contrast of every colour on both themes; nothing overflowing at 320 px, text 200 % and zoom 400 %, or on a phone held sideways; previous and next as 44 px targets; no script added by an article; each feed valid, in its language, with full addresses; the build stopping on a wrong frontmatter, an unknown component, raw HTML or a fourth picture width.
- **If @next/mdx ever blocks,** the articles move unchanged to next-mdx-remote-client or Markdoc's parser; if the index grows, to content-collections.

## Sources

- Next.js, [MDX guide](https://nextjs.org/docs/app/guides/mdx) and [Static exports](https://nextjs.org/docs/app/guides/static-exports).
- [hashicorp/next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) (archived); [kentcdodds/mdx-bundler](https://github.com/kentcdodds/mdx-bundler); [contentlayerdev/contentlayer](https://github.com/contentlayerdev/contentlayer); [Velite issue #408](https://github.com/zce/velite/issues/408).
- [leerob/next-mdx-blog](https://github.com/leerob/next-mdx-blog); [rauchg/blog](https://github.com/rauchg/blog); Josh Comeau, [How I Built My Blog v2](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/); Maggie Appleton, [content.config.ts](https://github.com/MaggieAppleton/maggieappleton.com-V3/blob/main/src/content.config.ts).
- Shiki, [Dual themes](https://shiki.style/guide/dual-themes).
- MDN, [scrollbar-width](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-width); Chrome, [Customize the color or thickness of a scrollbar](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/customize-scrollbar-color-and-thickness); Adrian Roselli, [Baseline Rules for Scrollbar Usability](https://adrianroselli.com/2019/01/baseline-rules-for-scrollbar-usability.html).
- Google Search Central, [Localized versions of your pages](https://developers.google.com/search/docs/specialty/international/localized-versions) and [Managing multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites).
- ProBlogger, [Full or partial RSS feeds](https://problogger.com/full-or-partial-rss-feeds/).
