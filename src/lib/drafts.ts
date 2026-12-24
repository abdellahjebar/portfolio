// Drafts (decision 0032). An article, a project or a domain marked as a draft is left out of the published build:
// no page, no item in a list, in the peek or in the feed. `npm run build:drafts` builds them in, for the layout tests
// and to read a draft before publishing it.
export const showDrafts = process.env.PORTFOLIO_DRAFTS === '1';

/** What a build publishes: every entry with drafts, else only those not marked as drafts. */
export function published<T>(
  entries: T[],
  isDraft: (entry: T) => boolean,
  drafts = showDrafts,
): T[] {
  return drafts ? entries : entries.filter((entry) => !isDraft(entry));
}
