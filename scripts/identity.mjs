// Makes the site's mark and its files (decision 0035): the tab icons, the home-screen icons and the social image,
// written to public/ and kept in the repository. Run it with `npm run identity` when the mark, the name or the fonts
// change; it needs the ITF fonts (`npm run fonts`) and Playwright's Chromium.
//
// The mark is "aj" in Geist Mono Medium, drawn as outlines (no font inside): the outlines were taken once from the
// font (SIL Open Font License 1.1), on a square of 160 units where the j's stem is 10 units wide and the baseline
// falls on a multiple of 10, so both land on whole pixels at 16 and 32 px. The social image is rendered by a browser
// from the site's fonts: the ITF licence allows images made with the font, not converting it.
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const paper = '#f4f1e8';
export const klein = '#002fa7';
export const ink = '#1b1a17';

/** "aj" on the 160 unit square: Geist Mono Medium, scaled 10/102, the j's stem on x 120 to 130, the baseline on y 110. */
export const letters =
  'M53.33 111.18Q48.43 111.18 44.51 109.41Q40.59 107.65 38.28 104.41Q35.98 101.18 35.98 96.86Q35.98 90.2 40.05 86.52Q44.12 82.84 52.35 81.18L69.22 77.65Q69.22 65.49 58.63 65.49Q53.73 65.49 50.98 67.75Q48.23 70 47.25 74.02L36.86 73.33Q38.33 65.88 44.02 61.27Q49.71 56.67 58.63 56.67Q68.63 56.67 73.87 62.35Q79.12 68.04 79.12 78.04V98.63Q79.12 100.39 79.85 101.13Q80.59 101.86 82.16 101.86H85.1V110Q84.51 110.1 83.19 110.2Q81.86 110.29 80.59 110.29Q71.76 110.29 70 102.75L69.9 102.55Q67.94 106.37 63.48 108.77Q59.02 111.18 53.33 111.18ZM54.8 103.04Q61.96 103.04 65.59 99.36Q69.22 95.69 69.22 89.51V85.49L54.71 88.43Q50 89.41 48.14 91.23Q46.27 93.04 46.27 96.08Q46.27 99.41 48.53 101.23Q50.78 103.04 54.8 103.04ZM96.27 124.71V116.37H112.16Q116.18 116.37 118.09 114.61Q120 112.84 120 108.14V66.18H97.06V57.84H130V108.73Q130 116.47 125.88 120.59Q121.76 124.71 113.23 124.71ZM119.71 50.29V40H129.9V50.29Z';

/**
 * The mark as SVG: paper letters on a Klein square, the same in both themes. `scale` shrinks the letters around the
 * centre, for the maskable icon whose content must fit the central circle.
 */
export function markSvg({ scale = 1, size } = {}) {
  const box = size ? ` width="${size}" height="${size}"` : '';
  const letterPath =
    scale === 1
      ? `<path fill="${paper}" d="${letters}"/>`
      : `<path fill="${paper}" transform="translate(80 80) scale(${scale}) translate(-80 -80)" d="${letters}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"${box}><rect width="160" height="160" fill="${klein}"/>${letterPath}</svg>\n`;
}

/** An ICO file holding one PNG image, as every browser since 2008 reads it. */
export function icoFromPng(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(size % 256, 6);
  header.writeUInt8(size % 256, 7);
  header.writeUInt8(0, 8); // no palette
  header.writeUInt8(0, 9);
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18); // offset of the image
  return Buffer.concat([header, png]);
}

/**
 * The social image: the paper, the mark, the name in Satoshi. The bottom left corner stays empty: X lays the page's title
 * over it (decision 0041).
 */
function socialHtml(fontUrl) {
  return `<!doctype html><html><head><style>
@font-face { font-family: Satoshi; src: url(${fontUrl}) format('woff2'); font-weight: 300 900; }
html, body { margin: 0; width: 1200px; height: 630px; background: ${paper}; }
svg { position: absolute; left: 80px; top: 80px; width: 160px; height: 160px; }
p { position: absolute; left: 76px; bottom: 112px; margin: 0; color: ${ink}; font: 500 128px/1 Satoshi;
    letter-spacing: -0.03em; }
</style></head><body>${markSvg()}<p>Abdellah Jebar</p></body></html>`;
}

async function main() {
  const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
  writeFileSync(out('icon.svg'), markSvg());
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const png = async (size, scale = 1) => {
      await page.setViewportSize({ width: size, height: size });
      await page.setContent(`<body style="margin:0">${markSvg({ scale, size })}</body>`);
      return page.screenshot({ clip: { x: 0, y: 0, width: size, height: size } });
    };
    writeFileSync(out('favicon.ico'), icoFromPng(await png(32), 32));
    writeFileSync(out('apple-touch-icon.png'), await png(180));
    writeFileSync(out('icon-192.png'), await png(192));
    writeFileSync(out('icon-512.png'), await png(512));
    writeFileSync(out('icon-maskable-512.png'), await png(512, 0.8));
    const font = new URL('../fonts/itf/Satoshi-Variable.woff2', import.meta.url).href;
    await page.setViewportSize({ width: 1200, height: 630 });
    // The page needs a file: origin to load the font from disk; the folder's listing is enough.
    await page.goto(new URL('../fonts/itf/', import.meta.url).href);
    await page.setContent(socialHtml(font), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    writeFileSync(
      out('og.png'),
      await page.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } }),
    );
  } finally {
    await browser.close();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
