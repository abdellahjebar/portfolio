// The curtain footer of decision 0017, without its first line since 0031, and the scrollbar beside it (0018).
import { expect, test, type Page } from '@playwright/test';

const flat = {
  light: { background: 'rgb(0, 47, 167)', text: 'rgb(244, 241, 232)' },
  dark: { background: 'rgb(150, 183, 248)', text: 'rgb(21, 20, 16)' },
};

const footer = (page: Page) => page.locator('footer');
const bigName = (page: Page) => page.locator('footer p[aria-hidden="true"]');

async function toBottom(page: Page) {
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect
    .poll(() => page.evaluate(() => innerHeight + scrollY - document.documentElement.scrollHeight))
    .toBeGreaterThanOrEqual(-1);
}

/** What the reader sees just above the bottom edge: the page above, or the footer behind it. */
async function seenAtBottom(page: Page) {
  const seen = await page.evaluate(() => {
    // The visible area: on a phone WebKit, it can end above innerHeight.
    const hit = document.elementFromPoint(20, (visualViewport?.height ?? innerHeight) - 10);
    const box = (selector: string) => {
      const rect = document.querySelector(selector)?.getBoundingClientRect();
      return rect ? `${Math.round(rect.top)}–${Math.round(rect.bottom)}` : 'none';
    };
    return {
      region: (hit?.closest('main, footer')?.tagName ?? '').toLowerCase(),
      // Shown when the check fails, to read what the browser laid out.
      layout: `hit ${hit?.tagName ?? 'none'}, innerHeight ${innerHeight}, visual ${visualViewport?.height}, scrollY ${scrollY}, page ${document.documentElement.scrollHeight}, main ${box('main')}, footer ${box('footer')}`,
    };
  });
  return seen;
}

for (const scheme of ['light', 'dark'] as const) {
  test(`is the flat of the ${scheme} theme, with the selection inverted`, async ({
    page,
    browserName,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/en/');
    await expect(footer(page)).toHaveCSS('background-color', flat[scheme].background);
    await expect(footer(page)).toHaveCSS('color', flat[scheme].text);
    if (browserName !== 'chromium') return; // Only Chromium reports the styles of ::selection.
    const selection = await page
      .locator('footer nav a')
      .first()
      .evaluate((link) => {
        const style = getComputedStyle(link, '::selection');
        return { background: style.backgroundColor, text: style.color };
      });
    expect(selection).toEqual({ background: flat[scheme].text, text: flat[scheme].background });
  });
}

test('waits behind the page and is uncovered at the end', async ({ page }) => {
  await page.goto('/fr/projets/');
  await expect(page.locator('main')).toHaveCSS('z-index', '1');
  const before = await seenAtBottom(page);
  expect(before.region, before.layout).toBe('main');
  await toBottom(page);
  const after = await seenAtBottom(page);
  expect(after.region, after.layout).toBe('footer');
  const top = await footer(page).evaluate((element) => element.getBoundingClientRect().top);
  expect(top).toBeGreaterThan(0);
});

test('links the pages, the site pages, GitHub, X and the feed, each 44 px high', async ({
  page,
  request,
}) => {
  await page.goto('/fr/a-propos/');
  const links = footer(page).locator('a');
  await expect(links).toHaveText([
    'Projets',
    'Écrits',
    'Pratiques',
    'À propos',
    'Colophon',
    'Contact',
    /GitHub/,
    /X/,
    /Flux RSS/,
  ]);
  // The feed of the page's language (0027), named without its arrow.
  const feed = footer(page).locator('a[href="/fr/feed.xml"]');
  await expect(feed).toHaveAccessibleName('Flux RSS');
  expect((await request.get('/fr/feed.xml')).status()).toBe(200);
  await expect(footer(page).locator('a[aria-current="page"]')).toHaveText('À propos');
  await expect(footer(page).getByRole('navigation', { name: 'Le site' })).toBeVisible();
  for (const height of await links.evaluateAll((all) =>
    all.map((link) => link.getBoundingClientRect().height),
  ))
    expect(height).toBeGreaterThanOrEqual(44);
  await toBottom(page);
  await footer(page).getByRole('link', { name: 'Colophon' }).click();
  await page.waitForURL('**/fr/colophon/');
  await expect(page.locator('h1')).toHaveText('Colophon');
});

test('shows a link that receives keyboard focus, instead of leaving it behind the page', async ({
  page,
}) => {
  await page.goto('/fr/projets/');
  const link = footer(page).getByRole('link', { name: 'Contact' });
  await link.focus();
  await expect
    .poll(() =>
      link.evaluate((element) => {
        const box = element.getBoundingClientRect();
        const middle = document.elementFromPoint(box.left + 4, box.top + box.height / 2);
        return box.bottom <= innerHeight && middle !== null && element.contains(middle);
      }),
    )
    .toBe(true);
});

test.describe('with text at 200 % on a 320 px screen', () => {
  test.skip(({ isMobile }) => isMobile, 'Screen sizes are set in the test.');

  for (const path of ['/fr/projets/', '/en/projects/']) {
    test(`${path}: every line and link stays on the screen`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(path);
      await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      // The name is set across the grid and cut by the edges on purpose; it is hidden from screen readers.
      const over = await page.evaluate(() =>
        Array.from(document.querySelectorAll('footer *'))
          .filter((element) => !element.closest('[aria-hidden="true"]'))
          .filter((element) => {
            const box = element.getBoundingClientRect();
            return box.width > 0 && box.right > document.documentElement.clientWidth + 0.5;
          })
          .map((element) => element.textContent?.trim()),
      );
      expect(over).toEqual([]);
    });
  }
});

test.describe('the name', () => {
  test.skip(({ isMobile }) => isMobile, 'Screen sizes are set in the test.');

  for (const [width, height] of [
    [320, 700],
    [768, 1024],
    [1280, 800],
    [1920, 1080],
  ] as const) {
    test(`fills the columns at ${width} × ${height}, at most a third of the height`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/en/');
      await page.evaluate(() => document.fonts.ready);
      const fit = await bigName(page).evaluate((name) => {
        const row = name.parentElement as HTMLElement;
        const style = getComputedStyle(row);
        const columns =
          row.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        const range = document.createRange();
        range.selectNodeContents(name);
        return {
          ratio: range.getBoundingClientRect().width / columns,
          size: parseFloat(getComputedStyle(name).fontSize),
        };
      });
      expect(fit.ratio).toBeGreaterThan(0.95);
      expect(fit.ratio).toBeLessThanOrEqual(1.01);
      expect(fit.size).toBeLessThanOrEqual(height * 0.32 + 0.5);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('is hidden from screen readers', async ({ page }) => {
    await page.goto('/en/');
    await expect(bigName(page)).toHaveAttribute('aria-hidden', 'true');
  });
});

test.describe('released', () => {
  test.skip(({ isMobile }) => isMobile, 'Screen sizes are set in the test.');

  test('on a short screen', async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto('/en/');
    await expect(footer(page)).toHaveCSS('position', 'static');
  });

  test('in print', async ({ page }) => {
    await page.goto('/en/');
    await page.emulateMedia({ media: 'print' });
    await expect(footer(page)).toHaveCSS('position', 'static');
  });
});

test('the footer opens with its lists: no line naming the person, the fonts and the year (0031)', async ({
  page,
}) => {
  await page.goto('/en/');
  const first = footer(page).locator('div > *').first();
  await expect(first).toHaveJSProperty('tagName', 'NAV');
  await expect(footer(page)).not.toContainText('Satoshi');
  await expect(footer(page)).not.toContainText(String(new Date().getFullYear()));
});
