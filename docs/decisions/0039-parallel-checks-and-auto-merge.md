# 0039. Shorter checks: browser tests in parallel, none for documentation, and auto-merge

- Status: Proposed
- Date: 2026-12-24
- Category: technical
- Amends: [0019](0019-browser-tests.md) (where the browser tests run in CI)
- Revisit when: the checks take more than 10 minutes, several people merge at the same time (then a merge queue), or the site is built from a file under `docs/`

## Context

`main` accepts a pull request only when its checks pass on a branch that is up to date. The checks take 7 to 11 minutes. Nearly all of it is the browser tests of [0019](0019-browser-tests.md): about 1,200, on two builds since [0032](0032-empty-pages.md), one build after the other in the same job. On a run of 7 minutes, they take 5 and a half.

They also run again when a commit changes only a decision record, which the site is not built from. And once the checks pass, the merge waits for someone to come back.

## Options considered

| Topic | Options |
|---|---|
| **The browser tests** | T1. One job, as now. T2. Several machines at the same time. T3. Fewer engines before the merge, the others after |
| **Documentation only** | D1. Everything runs. D2. The browser tests are left out |
| **The merge** | M1. By hand once the checks pass. M2. GitHub's auto-merge. M3. A merge queue |

## Constraints (pass or fail)

- **Every test runs before the merge** when the site can change.
- **One required check, "site",** which fails when any job fails, or is skipped for another reason than documentation only.
- **No ITF font in a public artifact** ([0015](0015-design-tokens-and-fonts.md)): the built site holds them.
- **No cost.**

## How the options were compared

- **What others aim for.** DORA sets an upper limit of about 10 minutes for the tests of each commit; Martin Fowler gives the same figure for the first build. At Google the average wait to submit a change is around 11 minutes; fast tests run before, slower ones after. Shopify brought its 95th percentile from 45 minutes to 18, for a goal of 10.
- **T1** is within the limit, but close to it on slow days. **T3** lets a fault that only WebKit shows reach `main`: it fails the first constraint. **T2** keeps every test; Playwright cuts a suite in shards for this, and standard runners are free on public repositories.
- **D2** was tried on past merges of this repository: it finds the pull requests that changed only records (#134, #138) and none of the others looked at.
- **M3** is made for teams that merge many pull requests at the same time; there is one developer here.

Measured on the pull request of this record, against the last run before it:

| | One job | In parallel |
|---|---|---|
| From the push to the result | 7 min 10 s (7 to 11 min on recent runs) | 3 min 30 s |
| Browser tests passed, published site | 616 | 626, with the 10 added by [0038](0038-cv-on-the-contact-page.md) |
| Browser tests passed, with drafts | 590 | 590 |

The slowest machine takes 3 min 15 s, the fastest 1 min 33 s: Playwright shares out the tests by number, not by length. About 40 s of each go to starting the image. More shards would gain little.

## Decision

**T2, D2 and M2.**

- **Four kinds of job** in the `Site` workflow: `changes` finds whether only documentation changes; `checks` runs types, lint, format, unit tests, the build and its size budget; `browser` runs the browser tests, each of the two builds cut in three shards, on six machines; `site` passes only when the others did.
- **`site` stays the only name the ruleset requires,** so the ruleset does not change. It always runs, because GitHub counts a skipped required check as passed.
- **Each machine builds the site itself.** It takes a few seconds, and sharing the build as an artifact would publish the ITF fonts.
- **Documentation only** means Markdown files at the root, or anything under `docs/`, in a pull request. The other checks still run. On `main`, everything always runs.
- **Auto-merge is on.** `merge-pr.sh` updates the branch if needed, then asks GitHub to merge once the checks pass, with a neutral body, so that release-please does not read the change twice. It is run only after the review: a commit pushed afterwards is merged too.

## Consequences

- **More machine time for less waiting:** each machine installs and builds before it tests.
- **A failed shard keeps its own report,** named after its build and its number.
- **When `main` moves** while a pull request waits, auto-merge does not update the branch: `merge-pr.sh` is run again.
- **A shard is not an engine:** Playwright shares out the tests, so one machine can run several engines.

## Sources

- DORA, [Continuous integration](https://dora.dev/capabilities/continuous-integration/) and [Test automation](https://dora.dev/capabilities/test-automation/).
- Martin Fowler, [Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html).
- Software Engineering at Google, [chapter 23, Continuous Integration](https://abseil.io/resources/swe-book/html/ch23.html).
- Shopify Engineering, [Keeping Developers Happy with a Fast CI](https://shopify.engineering/faster-shopify-ci).
- Playwright, [Continuous integration](https://playwright.dev/docs/ci) and [Sharding](https://playwright.dev/docs/test-sharding).
- GitHub, [GitHub-hosted runners](https://docs.github.com/en/actions/reference/runners/github-hosted-runners), [Automatically merging a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/automatically-merging-a-pull-request), and [Troubleshooting required status checks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/troubleshooting-required-status-checks).
