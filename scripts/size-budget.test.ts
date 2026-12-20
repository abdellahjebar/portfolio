// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { measure, status, type PageSize } from './size-budget.mjs';

let out: string;

function write(file: string, content: string) {
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), content);
}

// A small export with the ways a page loads JavaScript, as seen in a real Next.js 16 build.
beforeEach(() => {
  out = mkdtempSync(join(tmpdir(), 'size-budget-'));
  write(
    'fr/index.html',
    '<script src="/_next/static/chunks/main.js" async=""></script>' +
      '<script src="/_next/static/chunks/polyfills.js" noModule=""></script>' +
      // next/dynamic with server rendering: named in the React data written in the page
      '<script>self.__next_f.push([1,"static/chunks/dynamic-ssr.js"])</script>',
  );
  // next/dynamic without server rendering, and import() run on a click: named by another script
  write(
    '_next/static/chunks/main.js',
    '["static/chunks/dynamic-client.js","static/chunks/on-click.js"]',
  );
  write('_next/static/chunks/on-click.js', '"static/chunks/nested.js"');
  for (const name of ['dynamic-ssr', 'dynamic-client', 'nested', 'polyfills']) {
    write(`_next/static/chunks/${name}.js`, `/* ${name} */`);
  }
  write('_next/static/build-id/_buildManifest.js', 'self.__BUILD_MANIFEST={}');
});

afterEach(() => rmSync(out, { recursive: true, force: true }));

describe('measure', () => {
  it('counts every chunk a page can load, from file to file', () => {
    const [page] = measure(out).pages;
    expect(page?.files).toEqual([
      '_next/static/chunks/dynamic-client.js',
      '_next/static/chunks/dynamic-ssr.js',
      '_next/static/chunks/main.js',
      '_next/static/chunks/nested.js',
      '_next/static/chunks/on-click.js',
    ]);
    expect(page?.totalKB).toBeGreaterThan(page?.tagsKB ?? Infinity);
  });

  it('leaves out noModule polyfills, which current browsers do not download', () => {
    expect(measure(out).pages[0]?.files).not.toContain('_next/static/chunks/polyfills.js');
  });

  it('reports a JavaScript file that no page reaches, but not the Next.js manifests', () => {
    expect(measure(out).orphans).toEqual([]);
    write('_next/static/chunks/unknown.js', '/* loaded in a way the check does not see */');
    expect(measure(out).orphans).toEqual(['_next/static/chunks/unknown.js']);
  });
});

describe('status', () => {
  const budget = { jsErrorKB: 200, jsWarnKB: 170, htmlErrorKB: 50 };
  const page = (totalKB: number, htmlKB = 2): PageSize => ({
    page: 'fr/index.html',
    tagsKB: totalKB,
    totalKB,
    htmlKB,
    files: [],
  });

  it('passes up to the warning level, warns up to the budget, fails above it', () => {
    expect(status(page(170), budget)).toBe('ok');
    expect(status(page(170.1), budget)).toBe('warning');
    expect(status(page(200), budget)).toBe('warning');
    expect(status(page(200.1), budget)).toBe('over budget');
  });

  it('fails when the HTML is over its budget', () => {
    expect(status(page(100, 50.1), budget)).toBe('over budget');
  });
});
