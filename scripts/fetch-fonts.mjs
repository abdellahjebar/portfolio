// Downloads the fonts under the ITF licence (Satoshi, Zodiak) from Fontshare and checks them (decision 0015).
// The licence allows serving them from the site, but not publishing the files: they are written to a folder
// ignored by git. Each file is taken unchanged from the official archive and must match the SHA-256 listed in
// scripts/fonts.json, so a new version of a font is a deliberate change of that file.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateRawSync } from 'node:zlib';
import fonts from './fonts.json' with { type: 'json' };

export const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');

class ZipError extends Error {}

// Largest file read from an archive: far above a font (about 45 KB), low enough that a hostile archive cannot
// fill the memory when it is inflated.
const MAX_ENTRY_BYTES = 16 * 1024 * 1024;

// Reads one file from a zip archive with Node's zlib, so that no dependency is needed. The archive comes from the
// network and is parsed before its checksum is checked: any failure becomes a clear error (property tests in
// fetch-fonts.property.test.ts).
export function readZipEntry(archive, name) {
  try {
    return parseZipEntry(archive, name);
  } catch (error) {
    if (error instanceof ZipError) throw error;
    throw new ZipError(`Corrupt zip archive: ${error instanceof Error ? error.message : error}`);
  }
}

function parseZipEntry(archive, name) {
  const endOfDirectory = archive.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (endOfDirectory < 0) throw new ZipError('Not a zip archive.');
  const entries = archive.readUInt16LE(endOfDirectory + 10);
  let offset = archive.readUInt32LE(endOfDirectory + 16);
  for (let index = 0; index < entries; index += 1) {
    if (archive.readUInt32LE(offset) !== 0x02014b50) throw new ZipError('Corrupt zip directory.');
    const method = archive.readUInt16LE(offset + 10);
    const compressedSize = archive.readUInt32LE(offset + 20);
    const nameLength = archive.readUInt16LE(offset + 28);
    const extraLength = archive.readUInt16LE(offset + 30);
    const commentLength = archive.readUInt16LE(offset + 32);
    const localHeader = archive.readUInt32LE(offset + 42);
    const entryName = archive.toString('utf8', offset + 46, offset + 46 + nameLength);
    if (entryName === name) {
      const start =
        localHeader +
        30 +
        archive.readUInt16LE(localHeader + 26) +
        archive.readUInt16LE(localHeader + 28);
      const data = archive.subarray(start, start + compressedSize);
      if (method === 0) return Buffer.from(data);
      if (method === 8) return inflateRawSync(data, { maxOutputLength: MAX_ENTRY_BYTES });
      throw new ZipError(`Unsupported zip compression method ${method}.`);
    }
    offset += 46 + nameLength + extraLength + commentLength;
  }
  throw new ZipError(`${name} is not in the archive.`);
}

// Only Fontshare's official archives are downloaded, over HTTPS.
const OFFICIAL_SOURCE = 'https://api.fontshare.com/v2/fonts/download/';

// CI downloads the fonts on each of its machines: a passing fault of the network or of Fontshare is tried again. An
// answer that will not change, such as 404, is not.
const TRIES = 4;

export async function downloadArchive(url, pause = 2000) {
  for (let attempt = 1; ; attempt += 1) {
    let problem;
    let passing = true;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (response.ok) return Buffer.from(await response.arrayBuffer());
      problem = `HTTP ${response.status}`;
      passing = response.status >= 500 || response.status === 429;
    } catch (error) {
      problem = error instanceof Error ? error.message : String(error);
    }
    if (!passing || attempt === TRIES) throw new Error(`Download of ${url} failed: ${problem}.`);
    await new Promise((resolve) => setTimeout(resolve, pause * attempt));
  }
}

// Checksum of the file already on disk, or null when there is none. Reading it directly, rather than checking
// that it exists first, leaves no gap in which the file could change between the check and the read.
function checksumOnDisk(path) {
  try {
    return sha256(readFileSync(path));
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return null;
    throw error;
  }
}

// Writes every font that is missing or different; returns what was done for each one.
export async function ensureFonts(manifest, root = '.', download = downloadArchive) {
  const dir = join(root, manifest.dir);
  mkdirSync(dir, { recursive: true });
  const results = [];
  for (const font of manifest.fonts) {
    const target = join(dir, basename(font.entry));
    if (checksumOnDisk(target) === font.sha256) {
      results.push({ name: font.name, status: 'present' });
      continue;
    }
    if (!font.archive.startsWith(OFFICIAL_SOURCE)) {
      throw new Error(`${font.archive} is not an official Fontshare archive.`);
    }
    const file = readZipEntry(await download(font.archive), font.entry);
    const actual = sha256(file);
    if (actual !== font.sha256) {
      throw new Error(
        `${font.name}: SHA-256 ${actual} does not match ${font.sha256} in scripts/fonts.json. ` +
          'Fontshare may have published a new version: check it, then update the checksum on purpose.',
      );
    }
    writeFileSync(target, file);
    results.push({ name: font.name, status: 'downloaded' });
  }
  return results;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    for (const { name, status } of await ensureFonts(fonts)) console.log(`${name}: ${status}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
