// The mark's files (decision 0035): every page links the tab icons, the Apple icon, the manifest and the theme
// colour of each theme; the language pages carry the social image with its text in their language; each file
// answers with its type; the feed names its icon.
import { expect, test } from '@playwright/test';
import { getDictionary } from '../src/content/dictionaries';
import { locales } from '../src/lib/i18n';
import { pathFor } from '../src/lib/routes';
import { siteOrigin } from '../src/lib/site';

const files = [
  ['/favicon.ico', 'image/x-icon'],
  ['/icon.svg', 'image/svg+xml'],
  ['/apple-touch-icon.png', 'image/png'],
  ['/icon-192.png', 'image/png'],
  ['/icon-512.png', 'image/png'],
  ['/icon-maskable-512.png', 'image/png'],
  ['/og.png', 'image/png'],
  ['/manifest.webmanifest', 'application/manifest+json'],
] as const;

test('every file answers with its type', async ({ request }) => {
  for (const [path, type] of files) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['content-type'], path).toContain(type);
  }
});

for (const path of ['/', ...locales.map((locale) => pathFor(locale)), pathFor('fr', 'contact')]) {
  test(`${path} links the icons, the manifest and the theme colours`, async ({ page }) => {
    await page.goto(path);
    const head = page.locator('head');
    await expect(head.locator('link[rel="icon"][href="/favicon.ico"]')).toHaveAttribute(
      'sizes',
      '32x32',
    );
    await expect(head.locator('link[rel="icon"][href="/icon.svg"]')).toHaveAttribute(
      'type',
      'image/svg+xml',
    );
    await expect(
      head.locator('link[rel="apple-touch-icon"][href="/apple-touch-icon.png"]'),
    ).toHaveCount(1);
    await expect(head.locator('link[rel="manifest"]')).toHaveAttribute(
      'href',
      '/manifest.webmanifest',
    );
    const colours = await head
      .locator('meta[name="theme-color"]')
      .evaluateAll((metas) =>
        metas.map((meta) => [meta.getAttribute('media'), meta.getAttribute('content')]),
      );
    expect(colours).toEqual([
      ['(prefers-color-scheme: light)', '#f4f1e8'],
      ['(prefers-color-scheme: dark)', '#151410'],
    ]);
  });
}

for (const locale of locales) {
  test(`/${locale}/: the social image, its text in the page's language, a large card`, async ({
    page,
  }) => {
    await page.goto(pathFor(locale, 'writing'));
    const meta = (key: string) =>
      page.locator(`head meta[property="${key}"], head meta[name="${key}"]`).first();
    await expect(meta('og:image')).toHaveAttribute('content', `${siteOrigin}/og.png`);
    await expect(meta('og:image:width')).toHaveAttribute('content', '1200');
    await expect(meta('og:image:height')).toHaveAttribute('content', '630');
    await expect(meta('og:image:alt')).toHaveAttribute(
      'content',
      getDictionary(locale).site.socialAlt,
    );
    await expect(meta('og:locale')).toHaveAttribute('content', locale === 'fr' ? 'fr_FR' : 'en_US');
    await expect(meta('twitter:card')).toHaveAttribute('content', 'summary_large_image');
  });

  test(`/${locale}/feed.xml names the Apple icon as its icon`, async ({ request }) => {
    const feed = await (await request.get(`/${locale}/feed.xml`)).text();
    expect(feed).toContain(`<icon>${siteOrigin}/apple-touch-icon.png</icon>`);
  });
}
