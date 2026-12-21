// The home page in a real browser: theme colours (0002, 0006) and the site defaults (0018).
import { expect, test, type Page } from '@playwright/test';

const paper = { light: 'rgb(244, 241, 232)', dark: 'rgb(21, 20, 16)' };
const flat = {
  light: { background: 'rgb(0, 47, 167)', text: 'rgb(244, 241, 232)' },
  dark: { background: 'rgb(150, 183, 248)', text: 'rgb(21, 20, 16)' },
};
const thumb = { light: 'rgb(136, 134, 128)', dark: 'rgb(123, 121, 116)' };

/** Opens the French home page and fails the test on any error the page throws. */
async function open(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/fr/');
  return errors;
}

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`${scheme} theme`, () => {
    test.use({ colorScheme: scheme });

    test('paints the paper of the theme, without page errors', async ({ page }) => {
      const errors = await open(page);
      await expect(page.locator('body')).toHaveCSS('background-color', paper[scheme]);
      expect(errors).toEqual([]);
    });

    test('selects text in the colours of the flat', async ({ page, browserName }) => {
      test.skip(browserName !== 'chromium', 'Only Chromium reports the styles of ::selection.');
      await open(page);
      const selection = await page.locator('h1').evaluate((heading) => {
        const style = getComputedStyle(heading, '::selection');
        return { background: style.backgroundColor, text: style.color };
      });
      expect(selection).toEqual(flat[scheme]);
    });

    test('gives the scrollbar its standard colours in Firefox only', async ({
      page,
      browserName,
    }) => {
      await open(page);
      const colours = await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollbarColor,
      );
      // Chrome ignores the drawn scrollbar as soon as scrollbar-color is set (0018).
      expect(colours).toBe(
        browserName === 'firefox' ? `${thumb[scheme]} ${paper[scheme]}` : 'auto',
      );
    });
  });
}

test('stops the page at its edges', async ({ page }) => {
  await open(page);
  for (const element of ['html', 'body']) {
    await expect(page.locator(element)).toHaveCSS('overscroll-behavior-x', 'none');
    await expect(page.locator(element)).toHaveCSS('overscroll-behavior-y', 'none');
  }
});

test('reserves the scrollbar space, so the content does not move on a long page', async ({
  page,
}) => {
  await open(page);
  await expect(page.locator('html')).toHaveCSS('scrollbar-gutter', 'stable');
  await expect(page.locator('html')).toHaveCSS('overflow-y', 'scroll');
  const rightEdge = () =>
    page.locator('main').evaluate((main) => main.getBoundingClientRect().right);
  const short = await rightEdge();
  await page.locator('main').evaluate((main) => {
    for (let line = 0; line < 60; line += 1) {
      const paragraph = document.createElement('p');
      paragraph.textContent = 'Lorem ipsum dolor sit amet.';
      main.append(paragraph);
    }
  });
  expect(await page.evaluate(() => document.documentElement.scrollHeight > innerHeight)).toBe(true);
  expect(await rightEdge()).toBe(short);
});

test('balances the lines of headings', async ({ page }) => {
  await open(page);
  const wrap = await page
    .locator('h1')
    .evaluate((heading) => getComputedStyle(heading).getPropertyValue('text-wrap-style'));
  expect(wrap).toBe('balance');
});
