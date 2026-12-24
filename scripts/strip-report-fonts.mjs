// Takes the fonts out of the browser test report before CI publishes it (decisions 0015 and 0019). A failed test keeps
// a trace: a zip archive with a copy of every file the page received, the ITF fonts among them, whose licence does not
// allow a public download. The rest of the trace is kept as it is; it is shown with other fonts.
//   node scripts/strip-report-fonts.mjs <folder>...
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateRawSync } from 'node:zlib';

const END = Buffer.from([0x50, 0x4b, 0x05, 0x06]);
const FONT_NAME = /\.(woff2?|ttf|otf)$/i;
// The first bytes of a font file: WOFF2, WOFF, OpenType, TrueType.
const FONT_STARTS = ['774f4632', '774f4646', '4f54544f', '00010000'];
const isFont = (data) => FONT_STARTS.includes(data.subarray(0, 4).toString('hex'));

function readDirectory(archive) {
  const end = archive.lastIndexOf(END);
  if (end < 0) throw new Error('not a zip archive');
  const count = archive.readUInt16LE(end + 10);
  const start = archive.readUInt32LE(end + 16);
  if (count === 0xffff || start === 0xffffffff) throw new Error('zip64 archives are not supported');
  const entries = [];
  let offset = start;
  for (let index = 0; index < count; index += 1) {
    if (archive.readUInt32LE(offset) !== 0x02014b50) throw new Error('corrupt zip directory');
    const nameLength = archive.readUInt16LE(offset + 28);
    const length =
      46 + nameLength + archive.readUInt16LE(offset + 30) + archive.readUInt16LE(offset + 32);
    entries.push({
      name: archive.toString('utf8', offset + 46, offset + 46 + nameLength),
      method: archive.readUInt16LE(offset + 10),
      size: archive.readUInt32LE(offset + 20),
      local: archive.readUInt32LE(offset + 42),
      record: archive.subarray(offset, offset + length),
    });
    offset += length;
  }
  return { entries, start };
}

function content(archive, { name, method, size, local }) {
  if (archive.readUInt32LE(local) !== 0x04034b50) throw new Error(`corrupt entry ${name}`);
  const from = local + 30 + archive.readUInt16LE(local + 26) + archive.readUInt16LE(local + 28);
  const data = archive.subarray(from, from + size);
  if (method === 0) return data;
  if (method === 8) return inflateRawSync(data);
  throw new Error(`unknown compression of ${name}`);
}

/**
 * The archive without its fonts, recognised by name or by content, and the names taken out.
 * @param {Buffer} archive
 */
export function withoutFonts(archive) {
  const { entries, start } = readDirectory(archive);
  const removed = entries.filter(
    (entry) => FONT_NAME.test(entry.name) || isFont(content(archive, entry)),
  );
  if (removed.length === 0) return { archive, removed: [] };

  // Each entry is copied with all that follows it, up to the next one: its bytes do not change, only its place.
  const inOrder = [...entries].sort((a, b) => a.local - b.local);
  const files = [];
  const directory = [];
  let position = 0;
  inOrder.forEach((entry, index) => {
    if (removed.includes(entry)) return;
    const file = archive.subarray(entry.local, inOrder[index + 1]?.local ?? start);
    const record = Buffer.from(entry.record);
    record.writeUInt32LE(position, 42);
    files.push(file);
    directory.push(record);
    position += file.length;
  });
  const end = Buffer.alloc(22);
  END.copy(end);
  end.writeUInt16LE(directory.length, 8);
  end.writeUInt16LE(directory.length, 10);
  end.writeUInt32LE(
    directory.reduce((sum, record) => sum + record.length, 0),
    12,
  );
  end.writeUInt32LE(position, 16);
  return {
    archive: Buffer.concat([...files, ...directory, end]),
    removed: removed.map((entry) => entry.name),
  };
}

/**
 * Cleans every zip archive under `folder`, and refuses a web font lying outside an archive.
 * @param {string} folder
 */
export function stripFolder(folder) {
  let fonts = 0;
  let archives = 0;
  const files = readdirSync(folder, { recursive: true, withFileTypes: true });
  for (const file of files.filter((entry) => entry.isFile())) {
    const path = join(file.parentPath, file.name);
    const data = readFileSync(path);
    if (['wOF2', 'wOFF'].includes(data.toString('latin1', 0, 4))) {
      throw new Error(`${path} is a web font outside a trace`);
    }
    if (!file.name.endsWith('.zip')) continue;
    archives += 1;
    const cleaned = withoutFonts(data);
    if (cleaned.removed.length === 0) continue;
    // Read again before it is written: an archive that still holds a font must not leave this script.
    if (withoutFonts(cleaned.archive).removed.length > 0) throw new Error(`${path} keeps a font`);
    writeFileSync(path, cleaned.archive);
    fonts += cleaned.removed.length;
  }
  return { archives, fonts };
}

// Any failure stops the job's next step, which publishes the report.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const folder of process.argv.slice(2)) {
    const { archives, fonts } = stripFolder(folder);
    console.log(`${folder}: ${fonts} fonts taken out of ${archives} archives`);
  }
}
