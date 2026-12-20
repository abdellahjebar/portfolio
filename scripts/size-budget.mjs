// Measures the JavaScript each page of the static export can download (decision 0012).
// A page downloads the scripts of its HTML, the chunks named in its React data (next/dynamic) and the chunks
// those files name in turn (dynamic import() run later, for example on a click). Following these names from
// file to file counts every chunk a page can load, not only its <script> tags.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

export const BUDGET = {
  jsErrorKB: 200, // decision 0012: JavaScript one page can download, gzip
  jsWarnKB: 170, // critical-path figure of web.dev: a warning, the build still passes
  htmlErrorKB: 50, // the page's HTML, gzip
};

const SCRIPT_TAG = /<script[^>]*\ssrc="\/(_next\/[^"]+\.js)"[^>]*>/g;
const NAMED_FILE = /static\/[\w\-.~/]+?\.js/g;
// Next.js writes these manifests in every export, but no page of the App Router downloads them.
const MANIFEST = /^_next\/static\/[^/]+\/_[A-Za-z]+Manifest\.js$/;

function listFiles(root, extension, dir = root) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listFiles(root, extension, path);
    return path.endsWith(extension) ? [relative(root, path).split(sep).join('/')] : [];
  });
}

export function measure(outDir) {
  const read = (file) => readFileSync(join(outDir, file), 'utf8');
  const gzipKB = (file) => gzipSync(readFileSync(join(outDir, file))).length / 1024;
  const named = (text) =>
    [...text.matchAll(NAMED_FILE)]
      .map((match) => `_next/${match[0]}`)
      .filter((file) => existsSync(join(outDir, file)));

  const pages = listFiles(outDir, '.html').sort();
  // Scripts marked noModule are polyfills that current browsers do not download.
  const polyfills = new Set(
    pages.flatMap((page) =>
      [...read(page).matchAll(SCRIPT_TAG)]
        .filter((match) => /\snoModule/i.test(match[0]))
        .map((match) => match[1]),
    ),
  );

  const reachedByAPage = new Set();
  const sizes = pages.map((page) => {
    const html = read(page);
    const tags = [...html.matchAll(SCRIPT_TAG)]
      .map((match) => match[1])
      .filter((file) => !polyfills.has(file) && existsSync(join(outDir, file)));
    const files = new Set([...tags, ...named(html)].filter((file) => !polyfills.has(file)));
    const queue = [...files];
    while (queue.length > 0) {
      for (const file of named(read(queue.pop()))) {
        if (!files.has(file) && !polyfills.has(file)) {
          files.add(file);
          queue.push(file);
        }
      }
    }
    files.forEach((file) => reachedByAPage.add(file));
    return {
      page,
      tagsKB: [...new Set(tags)].reduce((total, file) => total + gzipKB(file), 0),
      totalKB: [...files].reduce((total, file) => total + gzipKB(file), 0),
      htmlKB: gzipKB(page),
      files: [...files].sort(),
    };
  });

  // A JavaScript file that no page reaches means the names above missed a way of loading it: the
  // measure would then be wrong, so it is reported.
  const orphans = listFiles(outDir, '.js')
    .filter((file) => !reachedByAPage.has(file) && !polyfills.has(file) && !MANIFEST.test(file))
    .sort();

  return { pages: sizes, orphans };
}

export function status(page, budget = BUDGET) {
  if (page.totalKB > budget.jsErrorKB || page.htmlKB > budget.htmlErrorKB) return 'over budget';
  if (page.totalKB > budget.jsWarnKB) return 'warning';
  return 'ok';
}
