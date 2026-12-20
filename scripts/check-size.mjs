// Size budget of the static export (decision 0012). Run after `next build`. Sizes are gzip-compressed, as a
// visitor downloads them. Fails when a page can download more JavaScript or HTML than the budget, or when a
// JavaScript file is reached by no page (the measure would have missed it); warns above the warning level.
import { BUDGET, measure, status } from './size-budget.mjs';

const { pages, orphans } = measure('out');
const annotate = (level, message) =>
  process.env.GITHUB_ACTIONS ? console.log(`::${level}::${message}`) : console.log(message);

console.table(
  pages.map((page) => ({
    page: page.page,
    'JS in tags (KB gz)': page.tagsKB.toFixed(1),
    'JS it can load (KB gz)': page.totalKB.toFixed(1),
    'HTML (KB gz)': page.htmlKB.toFixed(1),
    status: status(page),
  })),
);
console.log(
  `Budget per page: ${BUDGET.jsErrorKB} KB of JavaScript (warning above ${BUDGET.jsWarnKB} KB), ` +
    `${BUDGET.htmlErrorKB} KB of HTML (gzip).`,
);

let failed = false;
for (const page of pages) {
  const result = status(page);
  if (result === 'warning') {
    annotate('warning', `${page.page} can load ${page.totalKB.toFixed(1)} KB of JavaScript.`);
  }
  if (result === 'over budget') {
    annotate('error', `${page.page} is over budget.`);
    failed = true;
  }
}
for (const file of orphans) {
  annotate('error', `${file} is reached by no page: the size check does not see how it is loaded.`);
  failed = true;
}
if (failed) process.exit(1);
