// @vitest-environment node
// Checks the mark's files (decision 0035): the SVG in public/ is the one the script draws, the ICO header points to
// its PNG, and every PNG has the size the pages announce.
import { readFileSync } from 'node:fs';
import { icoFromPng, klein, markSvg, paper } from './identity.mjs';

const file = (name: string) => readFileSync(new URL(`../public/${name}`, import.meta.url));

/** Width and height from a PNG's header. */
function pngSize(png: Buffer): [number, number] {
  expect(png.subarray(1, 4).toString('latin1')).toBe('PNG');
  return [png.readUInt32BE(16), png.readUInt32BE(20)];
}

describe('the mark', () => {
  it('is paper letters on a Klein square, with no font and no theme rule inside', () => {
    const svg = markSvg();
    expect(svg).toContain(`fill="${klein}"`);
    expect(svg).toContain(`fill="${paper}"`);
    expect(svg).not.toMatch(/<text|font|prefers-color-scheme/);
  });

  it('is the file served as the tab icon', () => {
    expect(file('icon.svg').toString('utf8')).toBe(markSvg());
  });

  it('shrinks its letters around the centre for the maskable icon', () => {
    expect(markSvg({ scale: 0.8 })).toContain('translate(80 80) scale(0.8) translate(-80 -80)');
  });
});

describe('an ICO holding one PNG', () => {
  it('names one 32 px image of 32 bits and points to the PNG after its header', () => {
    const png = Buffer.from('89504e470d0a1a0a', 'hex');
    const ico = icoFromPng(png, 32);
    expect([ico.readUInt16LE(2), ico.readUInt16LE(4)]).toEqual([1, 1]);
    expect([ico[6], ico[7], ico.readUInt16LE(12)]).toEqual([32, 32, 32]);
    expect(ico.readUInt32LE(14)).toBe(png.length);
    expect(ico.subarray(ico.readUInt32LE(18)).equals(png)).toBe(true);
  });

  it('writes 0 for a 256 px image, as the format asks', () => {
    expect(icoFromPng(Buffer.alloc(1), 256)[6]).toBe(0);
  });
});

describe('the files in public/', () => {
  it.each([
    ['apple-touch-icon.png', 180],
    ['icon-192.png', 192],
    ['icon-512.png', 512],
    ['icon-maskable-512.png', 512],
  ])('%s is %i px square', (name, size) => {
    expect(pngSize(file(name))).toEqual([size, size]);
  });

  it('the social image is 1200 by 630', () => {
    expect(pngSize(file('og.png'))).toEqual([1200, 630]);
  });

  it('the favicon holds a 32 px PNG', () => {
    const ico = file('favicon.ico');
    expect(pngSize(ico.subarray(ico.readUInt32LE(18)))).toEqual([32, 32]);
  });

  it('the manifest lists icons that exist, the maskable one marked', () => {
    const manifest = JSON.parse(file('manifest.webmanifest').toString('utf8')) as {
      name: string;
      display: string;
      icons: { src: string; sizes: string; purpose?: string }[];
    };
    expect(manifest.name).toBe('Abdellah Jebar');
    expect(manifest.display).toBe('browser');
    for (const icon of manifest.icons) {
      const [w] = pngSize(file(icon.src.slice(1)));
      expect(icon.sizes).toBe(`${w}x${w}`);
    }
    expect(manifest.icons.filter((icon) => icon.purpose === 'maskable')).toHaveLength(1);
  });
});
