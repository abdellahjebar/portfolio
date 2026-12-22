// A project (decision 0026) at the widths of decision 0011: the article layout with the facts in the left margin
// from 80 rem and under the picture below, 44 px links, both themes, large text and zoom, the language switch,
// previous and next, the menu.
import { expect, test, type Page } from '@playwright/test';

const widths = [320, 360, 390, 639, 640, 768, 1024, 1279, 1280, 1440, 1920];
const project = '/fr/projets/premier-projet/';

type Box = { left: number; right: number; top: number; bottom: number; width: number };

async function box(page: Page, selector: string): Promise<Box> {
  return page
    .locator(selector)
    .first()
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
    test(`${project} at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(project);
      await noPageOverflow(page);
      // The layout the browser applies, once settled (WebKit: see article.spec.ts).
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
      const picture = await box(page, 'article > figure');
      const facts = await box(page, 'article dl');
      const first = await box(page, 'article dl + p');
      const terms = await page
        .locator('article dl > div')
        .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().left));

      // The text follows the narrow column of the title.
      expect(Math.abs(first.left - column.left)).toBeLessThan(1);
      expect(Math.abs(first.width - column.width)).toBeLessThan(1);

      if (twelve) {
        // Columns 1 to 2, beside the first paragraph, one fact under the other.
        expect(facts.right).toBeLessThan(first.left);
        expect(Math.abs(facts.left - picture.left)).toBeLessThan(1);
        expect(Math.abs(facts.top - first.top)).toBeLessThan(8);
        expect(new Set(terms.map(Math.round)).size).toBe(1);
      } else {
        // Under the picture, above the text, in two columns.
        expect(facts.top).toBeGreaterThanOrEqual(picture.bottom);
        expect(facts.bottom).toBeLessThanOrEqual(first.top);
        expect(new Set(terms.map(Math.round)).size).toBe(2);
      }
    });
  }
});

test('the facts: Year, Role, Stack and Links; Role and Links only when written', async ({
  page,
}) => {
  await page.goto('/en/projects/first-project/');
  await expect(page.locator('article dt')).toHaveText(['Year', 'Role', 'Stack', 'Links']);
  await expect(page.locator('article dd time')).toHaveAttribute('datetime', '2026-12-01');
  const repository = page.locator('article dd a');
  await expect(repository).toHaveAttribute('href', 'https://github.com/abdellahjebar/portfolio');
  // The arrow is hidden from screen readers: the link is named by its word alone.
  await expect(repository).toHaveAccessibleName('Repository');
  expect((await repository.boundingBox())?.height).toBeGreaterThanOrEqual(44);

  await page.goto('/en/projects/second-project/');
  await expect(page.locator('article dt')).toHaveText(['Year', 'Stack']);
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in the ${colorScheme} theme: every text at 4.5:1 on its background`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ colorScheme });
    await page.goto(project);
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
      for (const element of Array.from(main.querySelectorAll('p, h1, h2, a, dt, dd, time'))) {
        if (!element.textContent?.trim()) continue;
        const text = luminance(rgb(getComputedStyle(element).color));
        const background = luminance(rgb(backgroundOf(element)));
        const [light, dark] = [Math.max(text, background), Math.min(text, background)];
        lowest = Math.min(lowest, (light + 0.05) / (dark + 0.05));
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
    await page.goto(project);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await noPageOverflow(page);
  });

  test('text at 200 % on a 1440 px screen: nothing sideways', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(project);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await noPageOverflow(page);
  });

  test('zoom at 400 % on a 1280 px screen (320 by 180 CSS px): nothing sideways', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 180 });
    await page.goto(project);
    await noPageOverflow(page);
  });

  test('phone held sideways (844 by 390): nothing sideways', async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto(project);
    await noPageOverflow(page);
  });
});

test('on a phone: nothing sideways, the facts under the picture', async ({ page }) => {
  await page.goto(project);
  await noPageOverflow(page);
  const picture = await box(page, 'article > figure');
  const facts = await box(page, 'article dl');
  expect(facts.top).toBeGreaterThanOrEqual(picture.bottom);
});

test('previous and next: 44 px targets that lead to the other project', async ({ page }) => {
  await page.goto('/en/projects/first-project/');
  await expect(page.locator('nav[aria-label="Other projects"]')).toBeVisible();
  const next = page.getByRole('link', { name: /Next/ });
  expect((await next.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await next.click();
  await expect(page).toHaveURL(/\/en\/projects\/second-project\/$/);
  await expect(page.getByRole('link', { name: /Previous/ })).toBeVisible();
});

test('a project adds no script to its page', async ({ page }) => {
  const scripts = async (path: string) => {
    await page.goto(path);
    return page.locator('script[src]').count();
  };
  expect(await scripts(project)).toBe(await scripts('/fr/contact/'));
});

test('the language switch leads to the same project in the other language', async ({ page }) => {
  await page.goto(project);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
    'href',
    '/en/projects/first-project/',
  );
  await page.locator('header a[hreflang="en"]').first().click();
  await expect(page).toHaveURL(/\/en\/projects\/first-project\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Projects stays marked in both menus while one of its projects is read', async ({ page }) => {
  await page.goto(project);
  const links = page.locator('header a[href="/fr/projets/"]');
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) await expect(link).toHaveAttribute('aria-current', 'true');
});

test('the feeds hold writing only', async ({ request }) => {
  for (const lang of ['en', 'fr']) {
    const xml = await (await request.get(`/${lang}/feed.xml`)).text();
    expect(xml).not.toMatch(/projects\/|projets\//);
  }
});
