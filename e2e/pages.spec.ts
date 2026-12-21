// The pages and their addresses (decisions 0013, 0020), as a reader receives them.
import { expect, test } from '@playwright/test';
import { getDictionary } from '../src/content/dictionaries';
import { locales } from '../src/lib/i18n';
import { pageKeys, pathFor } from '../src/lib/routes';

for (const locale of locales) {
  for (const key of [undefined, ...pageKeys]) {
    const path = pathFor(locale, key);
    const texts = getDictionary(locale);
    const title = key ? texts.pages[key].title : texts.site.name;

    test(`${path} answers in its language, with its title and its pairs`, async ({
      page,
      request,
    }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('h1')).toHaveText(title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', path);

      const alternates = await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((links) =>
          links.map((link) => [link.getAttribute('hreflang'), link.getAttribute('href')]),
        );
      expect(alternates.map(([language]) => language).sort()).toEqual(['en', 'fr', 'x-default']);
      expect(Object.fromEntries(alternates)['x-default']).toBe(pathFor('en', key));
      for (const [, href] of alternates) {
        expect((await request.get(href ?? '')).status(), href ?? '').toBe(200);
      }
    });
  }
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('/ sends every visitor to the English home page', async ({ page }) => {
    await page.goto('/');
    await page.waitForURL('**/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test('an address in the other language does not exist', async ({ request }) => {
  expect((await request.get('/en/projets/')).status()).toBe(404);
  expect((await request.get('/fr/projects/')).status()).toBe(404);
});
