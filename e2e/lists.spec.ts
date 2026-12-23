// The list pages (decision 0027) at the widths of decision 0011: Writing as text with the date in the left margin
// from 80 rem, Projects with pictures two per row then one, the feed link, both themes, large text and zoom.
import { expect, test, type Page } from '@playwright/test';
import { locales } from '../src/lib/i18n';
import { feedPath, pathFor } from '../src/lib/routes';

const widths = [320, 360, 390, 639, 640, 768, 1024, 1279, 1280, 1440, 1920];

type Box = { left: number; right: number; top: number; bottom: number; width: number };

async function box(page: Page, selector: string, index = 0): Promise<Box> {
  return page
    .locator(selector)
    .nth(index)
    .evaluate((element) => {
      const r = element.getBoundingClientRect();
      return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width };
    });
}

async function noPageOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'the page scrolls sideways').toBeLessThanOrEqual(0);
}

/** The layout the browser applies, once settled (WebKit: see article.spec.ts). */
async function matches(page: Page, query: string): Promise<boolean> {
  return page.evaluate(
    (q) =>
      new Promise<boolean>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(matchMedia(q).matches))),
      ),
    query,
  );
}

test.describe('at every width', () => {
  test.skip(({ isMobile }) => isMobile, 'Widths are set in the test.');

  for (const width of widths) {
    test(`/en/writing/ and /en/projects/ at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });

      await page.goto('/en/writing/');
      await noPageOverflow(page);
      const twelve = await matches(page, '(width >= 80rem)');
      const opening = await box(page, 'main h1 + div');
      const date = await box(page, 'main li time');
      const title = await box(page, 'main li a');
      if (twelve) {
        // The date in columns 1 to 2, beside the title; the text in the column of the opening.
        expect(date.right).toBeLessThan(opening.left);
        expect(Math.abs(title.left - opening.left)).toBeLessThan(1);
      } else {
        expect(date.bottom).toBeLessThanOrEqual(title.top + 1);
        expect(Math.abs(date.left - opening.left)).toBeLessThan(1);
      }
      expect(await page.locator('main li img').count()).toBe(0);

      await page.goto('/en/projects/');
      await noPageOverflow(page);
      const eight = await matches(page, '(width >= 40rem)');
      const first = await box(page, 'main li', 0);
      const second = await box(page, 'main li', 1);
      const column = await box(page, 'main h1 + div');
      if (eight) {
        // Two per row, side by side, the first starting with the opening's column.
        expect(Math.abs(first.top - second.top)).toBeLessThan(1);
        expect(second.left).toBeGreaterThan(first.right);
        expect(Math.abs(first.left - column.left)).toBeLessThan(1);
        expect(Math.abs(first.width - second.width)).toBeLessThan(1);
        // From 80 rem the pair reaches past the narrow column, to column 10.
        if (twelve) expect(second.right).toBeGreaterThan(column.right + 1);
      } else {
        expect(second.top).toBeGreaterThan(first.bottom);
        expect(Math.abs(first.left - second.left)).toBeLessThan(1);
      }
      const picture = await box(page, 'main li img');
      expect(Math.abs(picture.width / (picture.bottom - picture.top) - 1.5)).toBeLessThan(0.02);
    });
  }
});

for (const locale of locales) {
  test(`/${locale}/: Writing lists every article, newest first, and offers the feed`, async ({
    page,
    request,
  }) => {
    await page.goto(pathFor(locale, 'writing'));
    const items = page.locator('main section li');
    await expect(items).toHaveCount(2);
    const dates = await items
      .locator('time')
      .evaluateAll((times) => times.map((time) => time.getAttribute('datetime') ?? ''));
    expect([...dates].sort().reverse()).toEqual(dates);
    for (const href of await items
      .locator('a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))) {
      expect(href.startsWith(pathFor(locale, 'writing')), href).toBe(true);
      expect((await request.get(href)).status(), href).toBe(200);
    }
    const feed = page.locator(`main a[href="${feedPath(locale)}"]`);
    await expect(feed).toHaveAccessibleName(locale === 'fr' ? 'Flux RSS' : 'RSS feed');
    expect((await request.get(feedPath(locale))).status()).toBe(200);
    for (const link of await page.locator('main a').all()) {
      expect(
        (await link.boundingBox())?.height ?? 0,
        await link.innerText(),
      ).toBeGreaterThanOrEqual(44);
    }
  });

  test(`/${locale}/: Projects lists every project, newest first, with its picture`, async ({
    page,
    request,
  }) => {
    await page.goto(pathFor(locale, 'projects'));
    const items = page.locator('main section li');
    await expect(items).toHaveCount(2);
    await expect(items.locator('img')).toHaveCount(2);
    const years = await items
      .locator('time')
      .evaluateAll((times) => times.map((time) => time.getAttribute('datetime') ?? ''));
    expect([...years].sort().reverse()).toEqual(years);
    for (const href of await items
      .locator('a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))) {
      expect(href.startsWith(pathFor(locale, 'projects')), href).toBe(true);
      expect((await request.get(href)).status(), href).toBe(200);
    }
    for (const link of await page.locator('main a').all()) {
      expect(
        (await link.boundingBox())?.height ?? 0,
        await link.innerText(),
      ).toBeGreaterThanOrEqual(44);
    }
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in the ${colorScheme} theme: every text of both lists at 4.5:1 on its background`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ colorScheme });
    for (const path of ['/en/writing/', '/fr/projets/']) {
      await page.goto(path);
      const worst = await page.locator('main').evaluate((main) => {
        const rgb = (value: string) => (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
        const luminance = ([r = 0, g = 0, b = 0]: number[]) => {
          const channel = (c: number) => {
            const s = c / 255;
            return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
          };
          return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
        };
        const backgroundOf = (element: Element | null): string => {
          for (let node = element; node; node = node.parentElement) {
            const colour = getComputedStyle(node).backgroundColor;
            if (colour !== 'rgba(0, 0, 0, 0)' && colour !== 'transparent') return colour;
          }
          return getComputedStyle(document.body).backgroundColor;
        };
        let lowest = 21;
        for (const element of Array.from(main.querySelectorAll('p, h1, a, time'))) {
          if (!element.textContent?.trim()) continue;
          const text = luminance(rgb(getComputedStyle(element).color));
          const background = luminance(rgb(backgroundOf(element)));
          const [light, dark] = [Math.max(text, background), Math.min(text, background)];
          lowest = Math.min(lowest, (light + 0.05) / (dark + 0.05));
        }
        return lowest;
      });
      expect(worst, path).toBeGreaterThanOrEqual(4.5);
    }
  });
}

test.describe('large text and zoom', () => {
  test.skip(({ isMobile }) => isMobile, 'Sizes are set in the test.');

  for (const path of ['/en/writing/', '/fr/projets/']) {
    test(`${path}: nothing sideways at text 200 % (320 and 1440 px), zoom 400 % and sideways on a phone`, async ({
      page,
    }) => {
      for (const [width, height, large] of [
        [320, 640, true],
        [1440, 900, true],
        [320, 180, false],
        [844, 390, false],
      ] as const) {
        await page.setViewportSize({ width, height });
        await page.goto(path);
        if (large) await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
        await noPageOverflow(page);
      }
    });
  }
});

test('on a phone: nothing sideways, one project per row, the date above the title', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Phones only.');
  await page.goto('/en/projects/');
  await noPageOverflow(page);
  const first = await box(page, 'main li', 0);
  const second = await box(page, 'main li', 1);
  expect(second.top).toBeGreaterThan(first.bottom);
  await page.goto('/en/writing/');
  await noPageOverflow(page);
  expect((await box(page, 'main li time')).bottom).toBeLessThanOrEqual(
    (await box(page, 'main li a')).top + 1,
  );
});

test('the list pages add no script to their page', async ({ page }) => {
  const scripts = async (path: string) => {
    await page.goto(path);
    return page.locator('script[src]').count();
  };
  const contact = await scripts('/fr/contact/');
  expect(await scripts('/fr/ecrits/')).toBe(contact);
  expect(await scripts('/fr/projets/')).toBe(contact);
});
