# Security

This repository holds a personal portfolio site: static pages, no accounts, no forms, and no personal data stored.

## Supported version

Only the `main` branch, which is the version online, receives fixes. There are no releases to maintain.

## What to report

- A vulnerability in the site as served: script injection, a page or file served that should not be, a weakness in the headers or the hosting setup.
- A weakness in the build or the CI: a workflow that could be abused, a dependency or action that could be replaced, the font download script (`scripts/fetch-fonts.mjs`) accepting a file it should refuse.
- A secret, private note or licensed font file published by mistake.

Out of scope: findings that need a compromised device or browser, and reports from automated scanners with no shown impact.

## How to report

Report privately through GitHub's security advisories:
https://github.com/abdellahjebar/portfolio/security/advisories/new

Please do not open a public issue for a security problem. Describe the problem, how to reproduce it and its impact.

## What happens next

- An acknowledgement within 7 days.
- An assessment within 14 days: confirmed or not, and how severe.
- A fix as soon as possible for a confirmed problem, then a public advisory crediting you, unless you prefer not to be named.

This is a project kept by one person: these are commitments of good faith, not a contract.
