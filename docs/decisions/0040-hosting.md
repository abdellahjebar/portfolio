# 0040. Hosting: Cloudflare Workers, on its free address first

- Status: Accepted, amended by [0041](0041-pages-address.md) (Cloudflare Pages at `abdellahjebar.pages.dev`; `/` always leads to English)
- Date: 2026-12-24
- Category: technical
- Revisit when: the site gets its own domain, the free plan changes, a deployment on every merge is wanted, or the host has a long outage

## Context

The site is a folder of files that any static host can serve ([0012](0012-framework-and-rendering.md)). It has never been online, and hosting was left for its own record. Until now its address in the code was a placeholder.

The pages that need content are still empty ([0032](0032-empty-pages.md)). The site can go online at no cost now, and get its own domain later.

## Options considered

| Option | In short |
|---|---|
| **H1.** Cloudflare Workers, static files | Free and unlimited requests for static files; rules in versioned files |
| **H2.** Netlify, free plan | Same kind of files; 20 deployments a month |
| **H3.** Vercel, Hobby plan | Made for Next.js; personal, non-commercial use only |
| **H4.** Bunny.net | From $1 a month; rules set in a dashboard |
| **H5.** statichost.eu | European, stores no visitor data; headers per path from €9 a month |
| **H6.** GitHub Pages | Free, next to the code |

## Constraints (pass or fail)

- **HTTPS on a domain of one's own,** when there is one.
- **Response headers per path,** and redirects on the server.
- **Terms that allow this site.**
- **No ITF font in a public file** ([0015](0015-design-tokens-and-fonts.md)): the built site cannot go through a public artifact.

**H6** fails: no custom headers were found, and its documented workflow goes through an artifact. **H5** passes on its paid plan only. **H3** passes with a doubt on "non-commercial", for a site that also serves a job search.

## Criteria, in order of importance

1. Reliability and security.
2. Easy to leave.
3. Cost over five years.
4. Quality of the deployment: previews, rollback, limited access.
5. Speed for the visitors.

## Decision

**H1, Cloudflare Workers, on its free address:** `portfolio.abdellahjebar.workers.dev`.

It comes first on cost and is never far behind elsewhere: the last 100 versions can be put back, a token can be limited to one site, and its header and redirect files have nearly the same syntax at H2 and H5.

- **No code runs at the host.** `wrangler.jsonc` names the folder to serve; `public/_headers` holds the response headers.
- **Search engines may list every page,** on the free address too, so that someone who looks up the name can find the site. Moving to a domain later costs little: Google says a permanent redirect loses no ranking signal, and that a small site moves in a few weeks.
- **Files named after their content are cached for a year;** everything else is checked again at each visit, the host's default.
- **The entry page keeps choosing the language** ([0013](0013-languages-and-urls.md)). A redirect on the server would send everyone to the same language.
- **Deployments are started by hand,** from `main`, by the `Deploy` workflow, which builds the site, sends it and checks it online. Its two secrets live in an environment limited to `main`.
- **The checks read the host's configuration** on every change, without sending anything.

## Consequences

- **The address will change** when the site gets its own domain. The free one should not be printed on a CV. The old address must then send each page to the new one with a 301 for at least a year, and the move be declared in Search Console. The host's redirect file cannot tell two domains apart, so the old name will need a small Worker of its own; this is not tested yet.
- **Pages still empty can appear in search results** until they have content.
- **Cloudflare is an American company** and processes the visitors' IP addresses. It had two large outages at the end of 2025.
- **One more development dependency, Wrangler,** with about a hundred packages behind it. None of it reaches the site.
- **On Windows with Smart App Control, the host's local engine is blocked:** it runs in a Linux container instead.
- **Not decided here:** the domain, a deployment on every merge, previews of pull requests, and a Content Security Policy.

## Checked

On Cloudflare's own engine, in a Linux container, with the built site:

| Request | Answer |
|---|---|
| `/`, `/en/`, `/fr/a-propos/` | 200, with no header that keeps search engines out |
| `/en` | 307 to `/en/` |
| `/fr/nope/`, `/_headers` | 404, with the site's page |
| A file of `/_next/static/` | cached for a year |

## Sources

- Cloudflare Workers, [Static assets](https://developers.cloudflare.com/workers/static-assets/), [Headers](https://developers.cloudflare.com/workers/static-assets/headers/), [HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/), [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) and [GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/).
- Cloudflare, [permissions limited to one Worker](https://developers.cloudflare.com/changelog/post/2026-09-15-granular-worker-permissions/).
- Google, [Move a site with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) and [Change of Address](https://support.google.com/webmasters/answer/9370220).
- Netlify, [Headers](https://docs.netlify.com/manage/routing/headers/). Vercel, [Limits](https://vercel.com/docs/limits). Bunny.net, [Pricing](https://bunny.net/pricing/). statichost.eu, [Custom headers](https://www.statichost.eu/docs/custom-headers/). GitHub Pages, [Custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
