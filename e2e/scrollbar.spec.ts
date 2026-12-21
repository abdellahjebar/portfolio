// The scrollbar beside the curtain footer (decision 0018): the track takes the flat where the footer shows, and
// the part of the thumb beside it the flat's text colour.
import { expect, test, type Page } from '@playwright/test';

// Headless Chromium hides scrollbars unless told otherwise.
test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] } });

async function toBottom(page: Page) {
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect
    .poll(() => page.evaluate(() => innerHeight + scrollY - document.documentElement.scrollHeight))
    .toBeGreaterThanOrEqual(-1);
}

test.describe('the scrollbar beside it', () => {
  test.skip(
    ({ browserName, isMobile }) => browserName !== 'chromium' || isMobile,
    'The drawn scrollbar is shown in Chromium on a desktop; WebKit runs in CI without a visible one.',
  );

  test('follows how much footer shows', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/fr/projets/');
    const read = () =>
      page.evaluate(() => {
        const style = document.documentElement.style;
        return {
          reveal: parseFloat(style.getPropertyValue('--reveal') || '0'),
          on: parseFloat(style.getPropertyValue('--thumb-on') || '0'),
          shown: Math.max(
            0,
            innerHeight - (document.querySelector('main')?.getBoundingClientRect().bottom ?? 0),
          ),
        };
      });
    expect(await page.evaluate(() => innerWidth - document.documentElement.clientWidth)).toBe(12);
    expect((await read()).reveal).toBe(0);
    await toBottom(page);
    await expect.poll(async () => (await read()).reveal).toBeGreaterThan(0);
    const bottom = await read();
    expect(Math.abs(bottom.reveal - bottom.shown)).toBeLessThanOrEqual(1);
    expect(bottom.on).toBeGreaterThan(0);
  });

  test('is left alone in a high-contrast mode', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto('/fr/projets/');
    await toBottom(page);
    await page.waitForTimeout(100);
    expect(
      await page.evaluate(() => document.documentElement.style.getPropertyValue('--reveal')),
    ).toBe('');
  });
});
