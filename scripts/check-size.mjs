// Size budget of the static export (decision 0012): fails when a page needs more JavaScript than the budget.
// Run after `next build`. Sizes are gzip-compressed, as a visitor downloads them.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const OUT = 'out';
const BUDGET_JS_KB = 200; // JavaScript loaded by one page, compressed
const BUDGET_HTML_KB = 50; // the page's HTML, compressed

const gzipKB = (file) => gzipSync(readFileSync(file)).length / 1024;

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return path.endsWith('.html') ? [path] : [];
  });
}

let failed = false;
const rows = htmlFiles(OUT)
  .sort()
  .map((page) => {
    const html = readFileSync(page, 'utf8');
    // Scripts marked noModule are polyfills that current browsers do not download.
    const scripts = new Set(
      [...html.matchAll(/<script[^>]*\ssrc="(\/_next\/[^"]+\.js)"[^>]*>/g)]
        .filter((match) => !/\snoModule/i.test(match[0]))
        .map((match) => match[1]),
    );
    const jsKB = [...scripts].reduce((total, src) => total + gzipKB(join(OUT, src)), 0);
    const htmlKB = gzipKB(page);
    const over = jsKB > BUDGET_JS_KB || htmlKB > BUDGET_HTML_KB;
    if (over) failed = true;
    return {
      page: relative(OUT, page),
      'JS (KB gz)': jsKB.toFixed(1),
      'HTML (KB gz)': htmlKB.toFixed(1),
      status: over ? 'OVER BUDGET' : 'ok',
    };
  });

console.table(rows);
console.log(
  `Budget per page: ${BUDGET_JS_KB} KB of JavaScript, ${BUDGET_HTML_KB} KB of HTML (gzip).`,
);
if (failed) {
  console.error('At least one page is over budget.');
  process.exit(1);
}
