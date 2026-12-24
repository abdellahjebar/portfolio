# 0041. Free address: Cloudflare Pages, so that LinkedIn shows the site's card

- Status: Accepted
- Date: 2026-12-24
- Category: technical
- Amends: [0040](0040-hosting.md) (the service, the address and what `/` answers)
- Revisit when: the site gets its own domain, or Cloudflare announces the end of Pages

## Context

The site went online at `portfolio.abdellahjebar.workers.dev` ([0040](0040-hosting.md)). Shared on X, the link shows the site's card ([0035](0035-mark-and-icons.md)). On LinkedIn it shows none: "Cannot display preview".

The same LinkedIn form was given two other links the same day. A site of the owner on `pages.dev` showed its card, and so did a trial copy of this site at `abdellahjebar.pages.dev`. The difference is the address, not the pages. LinkedIn does not explain why.

Two more things were found while sharing:

- `/` holds a redirect inside the page and no card, so only `/en/` could be shared.
- X lays the page's title over the bottom left corner of the image, where the name was.

## Options considered

| Option | In short |
|---|---|
| **A1.** Stay on `workers.dev` | Nothing to do; no card on LinkedIn |
| **A2.** `abdellahjebar.pages.dev`, on Cloudflare Pages | Free, same account, same header and redirect files; the card shows |
| **A3.** Buy the domain now | The lasting answer; costs money each year, and the owner prefers to wait |

## Decision

**A2.** The official address is `abdellahjebar.pages.dev`.

- **The old address sends every page to the same page at the new one,** with a 301. This is a Worker with one redirect file and no code (`hosting/old-address/`). It stays for at least a year.
- **`/` answers a 301 to `/en/`,** as [0020](0020-default-language-and-addresses.md) allowed once the host was chosen. The short address can now be shared. The page at `/` keeps its own redirect for any other host.
- **The `Deploy` workflow sends the site, checks it, and only then updates the old address.** It is still started by hand from `main`.
- **The checks rehearse the host on every change:** its own engine serves the built site and the old address, and the check made after a deployment runs on them. It replaces the dry run, which Pages does not have.
- **The name moves up in the social image,** clear of X's label.

The rest of 0040 stays: no code of ours at the host, search engines welcome, files cached for a year, secrets limited to `main`.

## Consequences

- **Cloudflare steers new projects to Workers.** Pages is a step before the site's own domain, not a lasting choice. The files sent are the same for both.
- **The access token needs one more right,** to edit Pages, besides the one to edit Workers.
- **The address will change once more** with the domain. That move can then redirect from both free addresses.
- **LinkedIn may change its mind** about either address; nothing in the site controls it.
- **Correction to 0040:** it said the entry page chooses the language. Since 0020, `/` always leads to English.

## Sources

- Cloudflare Pages, [Redirects](https://developers.cloudflare.com/pages/configuration/redirects/), [Headers](https://developers.cloudflare.com/pages/configuration/headers/), [Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/), [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) and [Wrangler configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/).
- Cloudflare Workers, [Redirects](https://developers.cloudflare.com/workers/static-assets/redirects/).
- Google, [Move a site with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).
