// @vitest-environment node
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  downloadArchive,
  ensureFonts,
  readZipEntry,
  sha256,
  type FontManifest,
} from './fetch-fonts.mjs';
import { zip } from './zip-fixture';

const font = Buffer.from('wOF2 font data '.repeat(200));
const archive = zip({
  'Font_Complete/License/FFL.txt': { data: Buffer.from('licence'), deflate: false },
  'Font_Complete/Fonts/WEB/fonts/Font-Variable.woff2': { data: font, deflate: true },
});
const manifest = (checksum = sha256(font)): FontManifest => ({
  dir: 'fonts/itf',
  fonts: [
    {
      name: 'Font',
      archive: 'https://api.fontshare.com/v2/fonts/download/font',
      entry: 'Font_Complete/Fonts/WEB/fonts/Font-Variable.woff2',
      sha256: checksum,
    },
  ],
});

let root: string;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'fetch-fonts-'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

describe('readZipEntry', () => {
  it('reads deflated and stored entries unchanged', () => {
    expect(readZipEntry(archive, 'Font_Complete/Fonts/WEB/fonts/Font-Variable.woff2')).toEqual(
      font,
    );
    expect(readZipEntry(archive, 'Font_Complete/License/FFL.txt').toString()).toBe('licence');
  });

  it('refuses an entry that would inflate beyond 16 MB', () => {
    const bomb = zip({ 'bomb.woff2': { data: Buffer.alloc(17 * 1024 * 1024), deflate: true } });
    expect(bomb.length).toBeLessThan(100_000);
    expect(() => readZipEntry(bomb, 'bomb.woff2')).toThrow('Corrupt zip archive');
  });

  it('fails on a missing entry', () => {
    expect(() => readZipEntry(archive, 'missing.woff2')).toThrow('is not in the archive');
  });
});

describe('downloadArchive', () => {
  const url = 'https://api.fontshare.com/v2/fonts/download/font';
  afterEach(() => vi.unstubAllGlobals());

  it('tries again after a passing fault', async () => {
    const answers = vi
      .fn()
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(new Response('archive'));
    vi.stubGlobal('fetch', answers);
    expect((await downloadArchive(url, 0)).toString()).toBe('archive');
    expect(answers).toHaveBeenCalledTimes(3);
  });

  it('gives up after four tries', async () => {
    const answers = vi.fn(async () => new Response(null, { status: 503 }));
    vi.stubGlobal('fetch', answers);
    await expect(downloadArchive(url, 0)).rejects.toThrow('HTTP 503');
    expect(answers).toHaveBeenCalledTimes(4);
  });

  it('does not insist on an answer that will not change', async () => {
    const answers = vi.fn(async () => new Response(null, { status: 404 }));
    vi.stubGlobal('fetch', answers);
    await expect(downloadArchive(url, 0)).rejects.toThrow('HTTP 404');
    expect(answers).toHaveBeenCalledTimes(1);
  });
});

describe('ensureFonts', () => {
  it('writes the file when its checksum matches', async () => {
    const results = await ensureFonts(manifest(), root, async () => archive);
    expect(results).toEqual([{ name: 'Font', status: 'downloaded' }]);
    expect(readFileSync(join(root, 'fonts/itf/Font-Variable.woff2'))).toEqual(font);
  });

  it('fails, and writes nothing, when the checksum differs', async () => {
    await expect(ensureFonts(manifest('0'.repeat(64)), root, async () => archive)).rejects.toThrow(
      'does not match',
    );
    expect(existsSync(join(root, 'fonts/itf/Font-Variable.woff2'))).toBe(false);
  });

  it('downloads only official Fontshare archives', async () => {
    const download = vi.fn(async () => archive);
    const elsewhere = manifest();
    elsewhere.fonts[0]!.archive = 'https://example.test/font.zip';
    await expect(ensureFonts(elsewhere, root, download)).rejects.toThrow('not an official');
    expect(download).not.toHaveBeenCalled();
  });

  it('does not download a file already present with the right checksum', async () => {
    await ensureFonts(manifest(), root, async () => archive);
    const download = vi.fn(async () => archive);
    expect(await ensureFonts(manifest(), root, download)).toEqual([
      { name: 'Font', status: 'present' },
    ]);
    expect(download).not.toHaveBeenCalled();
  });

  it('downloads again a file that was changed on disk', async () => {
    await ensureFonts(manifest(), root, async () => archive);
    writeFileSync(join(root, 'fonts/itf/Font-Variable.woff2'), 'modified');
    expect(await ensureFonts(manifest(), root, async () => archive)).toEqual([
      { name: 'Font', status: 'downloaded' },
    ]);
  });
});
