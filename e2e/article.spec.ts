// An article (decisions 0023 and 0024) at the widths of decision 0011: the text column, the three picture widths,
// the notes, the date, code block A, both themes, large text and zoom, and the feed.
import { expect, test, type Page } from '@playwright/test';

const widths = [320, 360, 390, 639, 640, 768, 1024, 1279, 1280, 1440, 1920];
const article = '/fr/ecrits/premier-article/';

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

test.describe('at every width', () => {
  test.skip(({ isMobile }) => isMobile, 'Widths are set in the test.');

  for (const width of widths) {
    test(`${article} at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(article);
      await noPageOverflow(page);
      // The layout the browser applies. WebKit leaves a classic scrollbar out of the width it gives media queries,
      // so with scrollbars always shown its 12 columns start 12 px later than in the other engines.
      // It also gives a first answer before the scrollbar is in place: read it once the layout has settled.
      const twelve = await page.evaluate(
        () =>
          new Promise<boolean>((resolve) =>
            requestAnimationFrame(() =>
              requestAnimationFrame(() => resolve(matchMedia('(width >= 80rem)').matches)),
            ),
          ),
      );
      expect(twelve || width < 1292).toBe(true);
      expect(!twelve || width >= 1280).toBe(true);

      const column = await box(page, 'article h1');
      const paragraph = await box(page, 'article h2 + .with-note > p');
      const code = await box(page, 'article pre');
      const outer = await page.locator('article').evaluate((element) => {
        const r = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          left: r.left + parseFloat(style.paddingLeft),
          right: r.right - parseFloat(style.paddingRight),
        };
      });

      // The text and code follow the narrow column of the title.
      expect(Math.abs(paragraph.left - column.left)).toBeLessThan(1);
      expect(Math.abs(paragraph.width - column.width)).toBeLessThan(1);
      expect(Math.abs(code.left - column.left)).toBeLessThan(1);
      expect(Math.abs(code.width - column.width)).toBeLessThan(1);

      // Pictures: three widths on 12 columns, two on 8, one on 4.
      const wide = await box(page, 'article figure[data-size="wide"]');
      const full = await box(page, 'article figure[data-size="full"]');
      const narrow = await box(page, 'article figure[data-size="column"]');
      expect(Math.abs(full.left - outer.left)).toBeLessThan(1);
      expect(Math.abs(full.right - outer.right)).toBeLessThan(1);
      expect(Math.abs(narrow.width - column.width)).toBeLessThan(1);
      if (twelve) {
        expect(Math.abs(wide.left - column.left)).toBeLessThan(1);
        expect(wide.right).toBeGreaterThan(column.right + 1);
        expect(wide.right).toBeLessThan(outer.right - 1);
      } else {
        expect(Math.abs(wide.left - outer.left)).toBeLessThan(1);
        expect(Math.abs(wide.right - outer.right)).toBeLessThan(1);
      }

      // Notes beside their paragraph from 80 rem, under it below.
      const note = await box(page, 'article h2 + .with-note > aside');
      if (twelve) {
        expect(note.left).toBeGreaterThan(paragraph.right);
        expect(note.top).toBeLessThan(paragraph.bottom);
      } else {
        expect(note.top).toBeGreaterThanOrEqual(paragraph.bottom);
        expect(Math.abs(note.left - paragraph.left)).toBeLessThan(1);
      }

      // The date and subjects beside the first paragraph from 80 rem, above it below.
      const date = await box(page, 'article time');
      const first = await box(page, 'article h1 ~ div > p:nth-child(2)');
      if (twelve) {
        expect(date.right).toBeLessThan(first.left);
        expect(Math.abs(date.top - first.top)).toBeLessThan(8);
      } else {
        expect(date.bottom).toBeLessThanOrEqual(first.top);
      }

      // The code scrolls inside itself.
      const scroll = await page
        .locator('article pre')
        .first()
        .evaluate((pre) => pre.scrollWidth - pre.clientWidth);
      expect(scroll).toBeGreaterThan(0);
    });
  }
});

test('code block: reached and scrolled with the keyboard, focus visible', async ({ page }) => {
  await page.goto(article);
  const pre = page.locator('article pre').first();
  await expect(pre).toHaveAttribute('tabindex', '0');
  await expect(pre).toHaveAttribute('dir', 'ltr');
  await expect(pre).toHaveAccessibleName('Code (tsx)');
  await pre.focus();
  const outline = await pre.evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(outline).toBe('solid');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('End');
  await expect.poll(() => pre.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`code block in the ${colorScheme} theme: every colour at 4.5:1 on its background`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto(article);
    const worst = await page.locator('article pre').evaluateAll((blocks) => {
      const rgb = (value: string) => (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
      const luminance = ([r = 0, g = 0, b = 0]: number[]) => {
        const channel = (c: number) => {
          const s = c / 255;
          return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
      };
      let lowest = 21;
      for (const block of blocks) {
        const background = luminance(rgb(getComputedStyle(block).backgroundColor));
        for (const span of Array.from(block.querySelectorAll('span'))) {
          if (!span.textContent?.trim()) continue;
          const text = luminance(rgb(getComputedStyle(span).color));
          const [light, dark] = [Math.max(text, background), Math.min(text, background)];
          lowest = Math.min(lowest, (light + 0.05) / (dark + 0.05));
        }
      }
      return lowest;
    });
    expect(worst).toBeGreaterThanOrEqual(4.5);
  });
}

test.describe('large text and zoom', () => {
  test.skip(({ isMobile }) => isMobile, 'Sizes are set in the test.');

  test('text at 200 % on a 320 px screen: nothing sideways', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(article);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    // The article only: the site footer runs over at this size on every page, a separate issue.
    const over = await page.evaluate(
      () =>
        Array.from(document.querySelectorAll('main *')).filter(
          (element) =>
            !element.closest('pre') &&
            element.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5,
        ).length,
    );
    expect(over).toBe(0);
  });

  test('zoom at 400 % on a 1280 px screen (320 by 180 CSS px): nothing sideways', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 180 });
    await page.goto(article);
    await noPageOverflow(page);
  });

  test('phone held sideways (844 by 390): nothing sideways', async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto(article);
    await noPageOverflow(page);
  });
});

test('on a phone: nothing sideways, the code scrolls inside itself', async ({ page }) => {
  await page.goto(article);
  await noPageOverflow(page);
  const scroll = await page
    .locator('article pre')
    .first()
    .evaluate((pre) => pre.scrollWidth - pre.clientWidth);
  expect(scroll).toBeGreaterThan(0);
});

test('previous and next: 44 px targets that lead to the other article', async ({ page }) => {
  await page.goto('/en/writing/first-article/');
  const next = page.getByRole('link', { name: /Next/ });
  expect((await next.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await next.click();
  await expect(page).toHaveURL(/\/en\/writing\/second-article\/$/);
  await expect(page.getByRole('link', { name: /Previous/ })).toBeVisible();
});

test('an article adds no script to its page', async ({ page }) => {
  const scripts = async (path: string) => {
    await page.goto(path);
    return page.locator('script[src]').count();
  };
  expect(await scripts(article)).toBe(await scripts('/fr/contact/'));
});

test('the language switch leads to the same article in the other language', async ({ page }) => {
  await page.goto(article);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
    'href',
    '/en/writing/first-article/',
  );
  await page.locator('header a[hreflang="en"]').first().click();
  await expect(page).toHaveURL(/\/en\/writing\/first-article\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Writing stays marked in both menus while one of its articles is read', async ({ page }) => {
  await page.goto(article);
  const links = page.locator('header a[href="/fr/ecrits/"]');
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) await expect(link).toHaveAttribute('aria-current', 'true');
});

test('every page announces its language feed', async ({ page }) => {
  for (const [path, feed] of [
    ['/fr/contact/', '/fr/feed.xml'],
    ['/en/', '/en/feed.xml'],
    [article, '/fr/feed.xml'],
  ] as const) {
    await page.goto(path);
    await expect(
      page.locator('link[rel="alternate"][type="application/atom+xml"]'),
    ).toHaveAttribute('href', feed);
  }
});

test('the feed of each language gives its articles in full, with full addresses', async ({
  request,
}) => {
  const ids = new Map<string, string[]>();
  for (const [lang, path, first] of [
    ['en', '/en/writing/', 'first-article'],
    ['fr', '/fr/ecrits/', 'premier-article'],
  ] as const) {
    const response = await request.get(`/${lang}/feed.xml`);
    expect(response.status()).toBe(200);
    const xml = await response.text();
    expect(xml).toMatch(
      /^<\?xml version="1.0" encoding="utf-8"\?>\n<feed xmlns="http:\/\/www.w3.org\/2005\/Atom"/,
    );
    expect(xml).toContain(`xml:lang="${lang}"`);
    expect(xml.match(/<entry>/g)).toHaveLength(2);
    expect(xml).toContain(`${path}${first}/`);
    // The whole article: its code, as plain text, and its notes.
    expect(xml).toContain('&lt;pre&gt;');
    expect(xml).toContain('note-number');
    // No relative address: every link and picture starts with the site's address.
    expect(xml).not.toMatch(/(href|src)=&quot;\//);
    expect(xml).not.toMatch(/href="\//);
    ids.set(
      lang,
      [...xml.matchAll(/<entry>\s*<id>(urn:uuid:[0-9a-f-]{36})<\/id>/g)].map((m) => m[1] ?? ''),
    );
  }
  // An article keeps the same identifier in both feeds: it is built on its folder, not its address.
  expect(ids.get('en')?.sort()).toEqual(ids.get('fr')?.sort());
});
