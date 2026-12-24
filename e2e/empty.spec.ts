// Empty pages (decisions 0032 and 0034), on the published build: while nothing is published on Writing, Projects,
// Practices, the Colophon or About, each shows under its title an icon, one line and a link to where the work lives; drafts have no
// page, no entry in a list or a feed. Both languages, from 320 px, large text and zoom.
import { expect, test } from '@playwright/test';
import { getDictionary } from '../src/content/dictionaries';
import { locales } from '../src/lib/i18n';
import { entryPath, pathFor } from '../src/lib/routes';

test.skip(
  process.env.PORTFOLIO_DRAFTS === '1',
  'The build with drafts has content on these pages.',
);

const empty = ['writing', 'projects', 'practices', 'colophon', 'about'] as const;

for (const locale of locales) {
  const texts = getDictionary(locale);
  for (const key of empty) {
    test(`/${locale}/ ${key}: the title, then an icon, one line and a link to where the work lives`, async ({
      page,
    }) => {
      await page.goto(pathFor(locale, key));
      await expect(page.locator('main h1')).toHaveText(texts.pages[key].title);
      const section = page.locator('main [data-part="empty"]');
      await expect(section).toHaveAttribute('aria-label', texts.empty.label);
      const icon = section.locator('svg');
      await expect(icon).toHaveAttribute('aria-hidden', 'true');
      expect((await icon.boundingBox())?.width).toBe(24);
      await expect(section.locator('p').first()).toHaveText(texts.empty[key].line);
      const link = section.locator('a');
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAttribute('href', texts.empty[key].link.href);
      await expect(link).toHaveText(`${texts.empty[key].link.label}\u2009↗`);
      expect((await link.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
      // Nothing else: no list, no lorem ipsum.
      await expect(page.locator('main ol, main ul')).toHaveCount(0);
      await expect(page.locator('main')).not.toContainText(
        'Lorem ipsum dolor sit amet, consectetur',
      );
    });
  }

  test(`/${locale}/: the drafts have no page and no line in the feed`, async ({ request }) => {
    for (const [page, slug] of [
      ['writing', locale === 'fr' ? 'premier-article' : 'first-article'],
      ['projects', locale === 'fr' ? 'premier-projet' : 'first-project'],
    ] as const) {
      const path = entryPath(locale, page, slug);
      expect((await request.get(path)).status(), path).toBe(404);
    }
    // The address the route keeps when nothing is published answers like any unknown one.
    expect((await request.get(entryPath(locale, 'writing', '_'))).status()).toBe(404);
    const feed = await (await request.get(`/${locale}/feed.xml`)).text();
    expect(feed).not.toContain('<entry>');
    expect(feed).not.toContain('<item>');
  });
}

test('the links lead to the owner’s public pages, the same in both languages', () => {
  const [fr, en] = [getDictionary('fr').empty, getDictionary('en').empty];
  for (const key of empty) {
    expect(fr[key].link.href).toBe(en[key].link.href);
    expect(new URL(en[key].link.href).protocol).toBe('https:');
  }
});

test.describe('large text and zoom', () => {
  test.skip(({ isMobile }) => isMobile, 'Sizes are set in the test.');

  for (const [name, width, height, zoom] of [
    ['text at 200 % on a 320 px screen', 320, 640, true],
    ['zoom at 400 % on a 1280 px screen (320 by 180 CSS px)', 320, 180, false],
  ] as const) {
    test(`${name}: nothing sideways on any empty page`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      for (const locale of locales)
        for (const key of empty) {
          await page.goto(pathFor(locale, key));
          if (zoom) await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          );
          expect(overflow, `${locale} ${key}`).toBeLessThanOrEqual(0);
        }
    });
  }
});

test('an empty page adds no script', async ({ page }) => {
  const scripts = async (path: string) => {
    await page.goto(path);
    return page.locator('script[src]').count();
  };
  expect(await scripts('/en/writing/')).toBe(await scripts('/en/contact/'));
});
