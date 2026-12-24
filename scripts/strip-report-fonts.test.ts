// @vitest-environment node
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readZipEntry } from './fetch-fonts.mjs';
import { stripFolder, withoutFonts } from './strip-report-fonts.mjs';
import { zip } from './zip-fixture';

const font = Buffer.from('wOF2 font data '.repeat(200));
const trace = Buffer.from('{"type":"action"}\n'.repeat(50));
const page = Buffer.from('<!DOCTYPE html>');
const withFonts = zip({
  'test.trace': { data: trace, deflate: true },
  'resources/a.woff2': { data: font, deflate: true },
  'resources/page.html': { data: page, deflate: false },
  // A font whose name does not say so.
  'resources/b.dat': { data: font, deflate: true },
});

let root: string;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'strip-report-'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

describe('withoutFonts', () => {
  it('takes the fonts out, by name and by content, and keeps every other file unchanged', () => {
    const { archive, removed } = withoutFonts(withFonts);
    expect(removed).toEqual(['resources/a.woff2', 'resources/b.dat']);
    expect(readZipEntry(archive, 'test.trace')).toEqual(trace);
    expect(readZipEntry(archive, 'resources/page.html')).toEqual(page);
    expect(() => readZipEntry(archive, 'resources/a.woff2')).toThrow('is not in the archive');
    expect(() => readZipEntry(archive, 'resources/b.dat')).toThrow('is not in the archive');
  });

  it('leaves an archive without fonts as it is', () => {
    const clean = zip({ 'test.trace': { data: trace, deflate: true } });
    expect(withoutFonts(clean)).toEqual({ archive: clean, removed: [] });
  });

  it('refuses what it cannot read', () => {
    expect(() => withoutFonts(Buffer.from('not a zip'))).toThrow('not a zip archive');
  });
});

describe('stripFolder', () => {
  it('cleans the archives of every folder', () => {
    mkdirSync(join(root, 'data'));
    writeFileSync(join(root, 'data', 'trace.zip'), withFonts);
    writeFileSync(join(root, 'index.html'), page);
    expect(stripFolder(root)).toEqual({ archives: 1, fonts: 2 });
    expect(withoutFonts(readFileSync(join(root, 'data', 'trace.zip'))).removed).toEqual([]);
  });

  it('refuses a web font outside an archive, whatever its name', () => {
    writeFileSync(join(root, 'attachment'), font);
    expect(() => stripFolder(root)).toThrow('is a web font outside a trace');
  });
});
