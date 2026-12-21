// The header of decision 0017, at the widths of decision 0011.
import { expect, test, type Page } from '@playwright/test';

const widths = [320, 360, 390, 639, 640, 768, 1024, 1279, 1280, 1440, 1920];

/** The header's links, in the order of the page: name, four menu entries, FR, EN. */
const headerLinks = (page: Page) => page.locator('header a');

async function boxes(page: Page) {
  return headerLinks(page).evaluateAll((links) =>
    links.map((link) => {
      const box = link.getBoundingClientRect();
      return {
        text: link.textContent ?? '',
        top: box.top,
        middle: box.top + box.height / 2,
        height: box.height,
      };
    }),
  );
}

async function makeLong(page: Page) {
  await page.locator('main').evaluate((main) => {
    for (let line = 0; line < 80; line += 1) {
      const paragraph = document.createElement('p');
      paragraph.textContent = 'Lorem ipsum dolor sit amet.';
      main.append(paragraph);
    }
  });
}

test.describe('at every width', () => {
  // The widths are set here; the phone projects would repeat the same checks.
  test.skip(({ isMobile }) => isMobile, 'Widths are set in the test.');

  for (const width of widths) {
    for (const path of ['/fr/projets/', '/en/']) {
      test(`${path} at ${width} px: rows, 44 px targets, nothing sideways`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        const links = await boxes(page);
        expect(links).toHaveLength(7);
        for (const link of links) expect(link.height, link.text).toBeGreaterThanOrEqual(44);

        const [name, ...rest] = links;
        const menu = rest.slice(0, 4);
        const language = rest.slice(4);
        // Some engines leave the scrollbar out of the width a media query reads, so at
        // exactly 640 px the page itself says which layout applies.
        const wide = await page.evaluate(() => matchMedia('(width >= 40rem)').matches);
        if (!wide) {
          // Two rows: the name and the language, then the menu.
          for (const code of language)
            expect(Math.abs(code.middle - (name?.middle ?? 0))).toBeLessThan(1);
          for (const entry of menu)
            expect(entry.top).toBeGreaterThanOrEqual((name?.top ?? 0) + 44 - 1);
        } else {
          // One row, the menu in the middle of the space between the name and the language.
          for (const link of rest)
            expect(Math.abs(link.middle - (name?.middle ?? 0)), link.text).toBeLessThan(1);
          const space = await page.evaluate(() => {
            const right = (selector: string) =>
              document.querySelector(selector)?.getBoundingClientRect().right ?? 0;
            const left = (selector: string) =>
              document.querySelector(selector)?.getBoundingClientRect().left ?? 0;
            return {
              before: left('header nav li:first-child a') - right('header a'),
              after: left('header nav + div') - right('header nav li:last-child a'),
            };
          });
          expect(Math.abs(space.before - space.after), JSON.stringify(space)).toBeLessThanOrEqual(
            1,
          );
        }

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});

test('the keyboard reaches the skip link, the name, the menu, then the language', async ({
  page,
  browserName,
}) => {
  test.skip(browserName === 'webkit', 'WebKit does not move focus to links with Tab by default.');
  await page.goto('/fr/projets/');
  const order: string[] = [];
  for (let step = 0; step < 8; step += 1) {
    await page.keyboard.press('Tab');
    order.push(await page.evaluate(() => document.activeElement?.textContent?.trim() ?? ''));
  }
  expect(order).toEqual([
    'Aller au contenu',
    'Abdellah Jebar',
    'Projets',
    'Écrits',
    'Pratiques',
    'À propos',
    'FR',
    'EN',
  ]);
  const skip = page.getByRole('link', { name: 'Aller au contenu' });
  await skip.focus();
  expect((await skip.boundingBox())?.height).toBeGreaterThanOrEqual(44);
});

test('marks the page being read and its language', async ({ page }) => {
  await page.goto('/fr/a-propos/');
  await expect(page.locator('header nav a[aria-current="page"]')).toHaveText('À propos');
  await expect(page.locator('header a[aria-current="true"]')).toHaveText('FR');
  await expect(page.getByRole('link', { name: 'English' })).toHaveAttribute('lang', 'en');
});

test('the language link leads to the same page in the other language', async ({ page }) => {
  await page.goto('/fr/pratiques/');
  await page.getByRole('link', { name: 'English' }).click();
  await page.waitForURL('**/en/practices/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText('Practices');
  await page.getByRole('link', { name: 'Français' }).click();
  await page.waitForURL('**/fr/pratiques/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
});

test('a menu link leads to its page and becomes the current one', async ({ page }) => {
  await page.goto('/en/');
  await page.locator('header nav').getByRole('link', { name: 'Writing' }).click();
  await page.waitForURL('**/en/writing/');
  await expect(page.locator('h1')).toHaveText('Writing');
  await expect(page.locator('header nav a[aria-current="page"]')).toHaveText('Writing');
});

test.describe('position', () => {
  test.skip(({ isMobile }) => isMobile, 'Screen sizes are set in the test.');

  test('stays at the top while reading, and keeps focus targets clear of it', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/en/about/');
    await makeLong(page);
    await page.evaluate(() => scrollTo(0, 1500));
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
    expect(
      await page.locator('header').evaluate((header) => header.getBoundingClientRect().top),
    ).toBe(0);
    await expect(page.locator('html')).toHaveCSS('scroll-padding-top', '45px');
  });

  test('scrolls away on a short screen', async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto('/en/about/');
    await makeLong(page);
    await page.evaluate(() => scrollTo(0, 600));
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
    expect(
      await page.locator('header').evaluate((header) => header.getBoundingClientRect().top),
    ).toBeLessThan(0);
  });

  test('is not fixed in print', async ({ page }) => {
    await page.goto('/en/about/');
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('header')).toHaveCSS('position', 'static');
  });
});
