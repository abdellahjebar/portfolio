// The page opening and the Contact page (decision 0021), as a reader receives them.
import { expect, test, type Page } from '@playwright/test';
import { contact } from '../src/content/contact';
import { getDictionary } from '../src/content/dictionaries';
import { locales } from '../src/lib/i18n';
import { pageKeys, pathFor } from '../src/lib/routes';

const address = contact.email;

/** The width of the page, in CSS pixels, from the media query the CSS itself uses. */
const isWide = (page: Page) => page.evaluate(() => matchMedia('(width >= 40rem)').matches);

for (const locale of locales) {
  const path = pathFor(locale, 'contact');

  test.describe(`${path}`, () => {
    test('shows the address once, whole, with its link and its name for screen readers', async ({
      page,
    }) => {
      await page.goto(path);
      const email = page.locator('main a[href^="mailto:"]');
      await expect(email).toHaveCount(1);
      await expect(email).toHaveAttribute('href', `mailto:${address}`);
      expect(await email.innerText()).toBe(address);
      await expect(email).toHaveAccessibleName(address);
      // The hidden fragment is in the source, never in what is shown or read.
      expect(await page.locator('main').innerText()).not.toContain('nospam');
      await expect(page.locator('main p').first()).toHaveText(
        getDictionary(locale).contact.sentence,
      );
      await expect(page.locator('main a[href="https://github.com/abdellahjebar"]')).toBeVisible();
      await expect(page.locator(`main a[href="${contact.linkedin}"]`)).toBeVisible();
      // X (0035), named without its arrow, the owner's own profile.
      const x = page.locator(`main a[href="${contact.x}"]`);
      await expect(x).toBeVisible();
      await expect(x).toHaveAccessibleName('X');
      await expect(x).toHaveAttribute('rel', 'me');
    });

    test('leads to the CV in the language of the page', async ({ page, request }) => {
      await page.goto(path);
      const cv = page.locator('main').getByRole('link', { name: 'CV (PDF)', exact: true });
      await expect(cv).toBeVisible();
      await expect(cv).toHaveAttribute('href', `/cv/abdellah-jebar-cv-${locale}.pdf`);
      const response = await request.get(contact.cv[locale]);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toBe('application/pdf');
      expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });

    test('places the address alone under 40 rem and first in the line from 40 rem', async ({
      page,
    }) => {
      await page.goto(path);
      const tops = await page
        .locator('main p:has(a[href^="mailto:"]) a')
        .evaluateAll((links) => links.map((link) => Math.round(link.getBoundingClientRect().top)));
      const [email, ...others] = tops;
      if (await isWide(page)) {
        for (const top of others) expect(Math.abs(top - (email ?? 0))).toBeLessThanOrEqual(1);
      } else {
        for (const top of others) expect(top).toBeGreaterThan(email ?? 0);
      }
    });

    test('keeps every link at least 44 px high', async ({ page }) => {
      await page.goto(path);
      const heights = await page
        .locator('main a')
        .evaluateAll((links) => links.map((link) => link.getBoundingClientRect().height));
      for (const height of heights) expect(height).toBeGreaterThanOrEqual(44);
    });

    for (const [width, scale] of [
      [320, 1],
      [320, 2],
      [700, 2],
    ] as const) {
      test(`overflows nothing at ${width} px with text at ${scale * 100} %`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        await page.evaluate((s) => {
          document.documentElement.style.fontSize = `${s * 100}%`;
        }, scale);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
        const email = page.locator('main a[href^="mailto:"]');
        expect(await email.innerText()).toBe(address);
      });
    }

    test('never serves the address in clear', async ({ request }) => {
      for (const file of [path, `${path}index.txt`]) {
        const response = await request.get(file);
        if (response.status() === 404) continue;
        expect(await response.text(), file).not.toContain(address);
      }
    });
  });

  test(`no page of ${locale} overflows at 320 px with text at 200 %`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    for (const key of [undefined, ...pageKeys]) {
      await page.goto(pathFor(locale, key));
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      const sizes = await page.evaluate(() => {
        const title = document.querySelector('main h1') as HTMLElement;
        return {
          page: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          title: title.scrollWidth - title.clientWidth,
        };
      });
      expect(sizes.page, pathFor(locale, key)).toBeLessThanOrEqual(0);
      expect(sizes.title, pathFor(locale, key)).toBeLessThanOrEqual(0);
    }
  });

  test(`every page of ${locale} opens with its title and its column on the grid`, async ({
    page,
  }) => {
    for (const key of pageKeys) {
      await page.goto(pathFor(locale, key));
      const title = page.locator('main h1');
      await expect(title).toHaveText(getDictionary(locale).pages[key].title);
      const box = await title.evaluate((h1) => {
        const style = getComputedStyle(h1);
        const rect = h1.getBoundingClientRect();
        const grid = h1.parentElement?.getBoundingClientRect();
        const name = document.querySelector('header a:not([href^="#"])')?.getBoundingClientRect();
        return {
          size: parseFloat(style.fontSize),
          lineHeight: parseFloat(style.lineHeight),
          left: rect.left,
          right: rect.right,
          columns: getComputedStyle(h1.parentElement as Element)
            .gridTemplateColumns.split(' ')
            .map(parseFloat),
          gap: parseFloat(getComputedStyle(h1.parentElement as Element).columnGap),
          gridLeft:
            (grid?.left ?? 0) +
            parseFloat(getComputedStyle(h1.parentElement as Element).paddingLeft),
          nameLeft: name?.left ?? 0,
        };
      });
      expect(box.size).toBeGreaterThanOrEqual(40);
      expect(box.size).toBeLessThanOrEqual(72);
      expect(box.lineHeight).toBeCloseTo(box.size, 0);
      // The column starts on column 1, or column 3 on 12 columns, and ends after 6 columns on 8 and 12.
      const start = box.columns.length === 12 ? 2 : 0;
      const span = box.columns.length === 4 ? 4 : 6;
      const column = box.columns[0] ?? 0;
      const expectedLeft = box.gridLeft + start * (column + box.gap);
      expect(Math.abs(box.left - expectedLeft)).toBeLessThanOrEqual(1);
      expect(
        Math.abs(box.right - box.left - (span * column + (span - 1) * box.gap)),
      ).toBeLessThanOrEqual(1);
      if (start === 0) expect(Math.abs(box.left - box.nameLeft)).toBeLessThanOrEqual(1);
    }
  });
}
