// @vitest-environment node
// Property-based tests (fuzzing) of the zip reader. readZipEntry parses an archive downloaded from the network
// before its checksum is checked, so any sequence of bytes must give either the file or a clear error.
import fc from 'fast-check';
import { readZipEntry } from './fetch-fonts.mjs';
import { zip } from './zip-fixture';

const KNOWN_ERRORS =
  /Not a zip archive|Corrupt zip|is not in the archive|Unsupported zip compression/;

function readsOrRefuses(archive: Buffer, name: string) {
  try {
    expect(Buffer.isBuffer(readZipEntry(archive, name))).toBe(true);
  } catch (error) {
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toMatch(KNOWN_ERRORS);
  }
}

const entryName = fc.stringMatching(/^[A-Za-z0-9_][A-Za-z0-9_./-]{0,40}$/);

describe('readZipEntry with generated input', () => {
  it('gives back every file of a valid archive unchanged', () => {
    fc.assert(
      fc.property(
        fc.uniqueArray(
          fc.record({
            name: entryName,
            data: fc.uint8Array({ maxLength: 2048 }),
            deflate: fc.boolean(),
          }),
          {
            minLength: 1,
            maxLength: 5,
            selector: (entry) => entry.name,
          },
        ),
        (entries) => {
          const archive = zip(
            Object.fromEntries(
              entries.map(({ name, data, deflate }) => [
                name,
                { data: Buffer.from(data), deflate },
              ]),
            ),
          );
          for (const { name, data } of entries) {
            expect(readZipEntry(archive, name)).toEqual(Buffer.from(data));
          }
        },
      ),
    );
  });

  it('refuses random bytes with a clear error', () => {
    fc.assert(
      fc.property(fc.uint8Array({ maxLength: 4096 }), (bytes) => {
        readsOrRefuses(Buffer.from(bytes), 'Font-Variable.woff2');
      }),
    );
  });

  it('refuses a damaged archive with a clear error', () => {
    const archive = zip({
      'Font_Complete/License/FFL.txt': { data: Buffer.from('licence'), deflate: false },
      'Font_Complete/Fonts/WEB/fonts/Font-Variable.woff2': {
        data: Buffer.from('wOF2 font data '.repeat(50)),
        deflate: true,
      },
    });
    fc.assert(
      fc.property(
        fc.array(
          fc.record({ at: fc.nat({ max: archive.length - 1 }), value: fc.nat({ max: 255 }) }),
          {
            minLength: 1,
            maxLength: 8,
          },
        ),
        (changes) => {
          const damaged = Buffer.from(archive);
          for (const { at, value } of changes) damaged[at] = value;
          readsOrRefuses(damaged, 'Font_Complete/Fonts/WEB/fonts/Font-Variable.woff2');
        },
      ),
      { numRuns: 2000 },
    );
  });
});
