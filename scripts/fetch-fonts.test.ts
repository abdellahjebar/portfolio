// @vitest-environment node
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';
import { ensureFonts, readZipEntry, sha256, type FontManifest } from './fetch-fonts.mjs';

// Builds a zip archive in memory, with one deflated and one stored entry, as font archives contain.
function zip(files: Record<string, { data: Buffer; deflate: boolean }>): Buffer {
  const locals: Buffer[] = [];
  const centrals: Buffer[] = [];
  let offset = 0;
  for (const [name, { data, deflate }] of Object.entries(files)) {
    const body = deflate ? deflateRawSync(data) : data;
    const fileName = Buffer.from(name);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(deflate ? 8 : 0, 8);
    local.writeUInt32LE(crc32(data), 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(fileName.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(deflate ? 8 : 0, 10);
    central.writeUInt32LE(crc32(data), 16);
    central.writeUInt32LE(body.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(fileName.length, 28);
    central.writeUInt32LE(offset, 42);
    locals.push(local, fileName, body);
    centrals.push(central, fileName);
    offset += local.length + fileName.length + body.length;
  }
  const directory = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, directory, end]);
}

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

  it('fails on a missing entry', () => {
    expect(() => readZipEntry(archive, 'missing.woff2')).toThrow('is not in the archive');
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
