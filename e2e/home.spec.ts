// The home page (decisions 0025 and 0026) at the widths of decision 0011: the name across the grid, the narrow column, the
// Klein square from 40 rem, the peek of the latest articles, the links, both themes, both languages, large text
// and zoom.
import { expect, test, type Page } from '@playwright/test';
import { locales } from '../src/lib/i18n';
import { pathFor, projectPath } from '../src/lib/routes';

const widths = [320, 360, 390, 639, 640, 768, 1024, 1279, 1280, 1440, 1920];

type Box = {
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
};

async function box(page: Page, selector: string): Promise<Box> {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const r = element.getBoundingClientRect();
      return {
        left: r.left,
        right: r.right,
        top: r.top,
        bottom: r.bottom,
        width: r.width,
        height: r.height,
      };
    });
}

async function noPageOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'the page scrolls sideways').toBeLessThanOrEqual(0);
}

/** Whether a media query matches once the layout has settled (WebKit answers first without its scrollbar). */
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
    test(`/en/ at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/en/');
      await noPageOverflow(page);
      const eight = await matches(page, '(width >= 40rem)');
      const twelve = await matches(page, '(width >= 80rem)');
      // WebKit leaves its 12 px scrollbar out of the width it gives media queries.
      expect(eight || width < 652).toBe(true);
      expect(!eight || width >= 640).toBe(true);
      expect(twelve || width < 1292).toBe(true);
      expect(!twelve || width >= 1280).toBe(true);

      const rule = await box(page, 'main [data-part="rule"]');
      const title = await box(page, 'main h1');
      const intro = await box(page, 'main [data-part="intro"]');
      const peek = await box(page, 'main section[aria-labelledby="peek"]');
      const contacts = await box(page, 'main [data-part="contacts"]');

      // The name starts on the grid's edge; the rule spans the grid.
      expect(Math.abs(title.left - rule.left)).toBeLessThan(1);
      // The introduction, the peek and the contacts share the narrow column.
      for (const part of [peek, contacts]) {
        expect(Math.abs(part.left - intro.left)).toBeLessThan(1);
        expect(Math.abs(part.width - intro.width)).toBeLessThan(1);
      }
      // The peek: the project first on a phone; from 40 rem on the right, level with the first article.
      const project = await box(page, 'main li[data-kind="project"]');
      const first = await box(page, 'main li[data-kind="article"]');
      if (!eight) {
        expect(project.bottom).toBeLessThanOrEqual(first.top);
        expect(Math.abs(project.left - first.left)).toBeLessThan(1);
      } else {
        expect(project.left).toBeGreaterThan(first.right);
        expect(Math.abs(project.top - first.top)).toBeLessThan(1);
        expect(Math.abs(project.right - peek.right)).toBeLessThan(1);
      }

      if (!eight) {
        expect(Math.abs(intro.left - rule.left)).toBeLessThan(1);
        expect(Math.abs(intro.width - rule.width)).toBeLessThan(1);
        await expect(page.locator('main [data-part="square"]')).toBeHidden();
      } else {
        // Columns 1 to 6 of 8, or 3 to 8 of 12.
        expect(Math.abs(intro.left - rule.left) < 1).toBe(!twelve);
        expect(intro.right).toBeLessThan(rule.right - 1);
        // The square: square, on the right edge of the grid, its top on the introduction's.
        const square = await box(page, 'main [data-part="square"]');
        expect(Math.abs(square.width - square.height)).toBeLessThan(1);
        expect(Math.abs(square.right - rule.right)).toBeLessThan(1);
        expect(Math.abs(square.top - intro.top)).toBeLessThan(1);
        expect(square.left).toBeGreaterThan(intro.right);
      }
    });
  }
});

for (const locale of locales) {
  test(`/${locale}/: the peek shows the project, then the latest articles, newest first; every link is 44 px high`, async ({
    page,
    request,
  }) => {
    await page.goto(pathFor(locale));
    const peek = page.locator('main section[aria-labelledby="peek"] li');
    await expect(peek).toHaveCount(3);
    await expect(peek.first()).toHaveAttribute('data-kind', 'project');
    // The project marked featured, not the newest (0026), and its page answers.
    const shown = projectPath(locale, locale === 'fr' ? 'premier-projet' : 'first-project');
    await expect(peek.first().locator('a')).toHaveAttribute('href', shown);
    expect((await request.get(shown)).status(), shown).toBe(200);
    const items = page.locator('main section[aria-labelledby="peek"] li[data-kind="article"]');
    await expect(items).toHaveCount(2);
    const dates = await items
      .locator('time')
      .evaluateAll((times) => times.map((time) => time.getAttribute('datetime') ?? ''));
    expect([...dates].sort().reverse()).toEqual(dates);
    const writing = pathFor(locale, 'writing');
    for (const href of await items
      .locator('a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))) {
      expect(href.startsWith(writing) && href !== writing, href).toBe(true);
      expect((await request.get(href)).status(), href).toBe(200);
    }
    await expect(
      page.locator(
        'main section[aria-labelledby="peek"] > p a[href="' + pathFor(locale, 'projects') + '"]',
      ),
    ).toBeVisible();
    await expect(
      page.locator('main section[aria-labelledby="peek"] > p a[href="' + writing + '"]'),
    ).toBeVisible();
    for (const link of await page.locator('main a').all()) {
      const height = (await link.boundingBox())?.height ?? 0;
      expect(height, await link.innerText()).toBeGreaterThanOrEqual(44);
    }
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in the ${colorScheme} theme: every text at 4.5:1 on its background, the square included`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ colorScheme });
    await page.goto('/en/');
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
      for (const element of Array.from(main.querySelectorAll('p, h1, h2, a, time'))) {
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
    await page.goto('/en/');
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await noPageOverflow(page);
  });

  test('zoom at 400 % on a 1280 px screen (320 by 180 CSS px): nothing sideways', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 180 });
    await page.goto('/en/');
    await noPageOverflow(page);
  });

  test('phone held sideways (844 by 390): nothing sideways', async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto('/en/');
    await noPageOverflow(page);
  });

  test('text at 200 % on a 1440 px screen: the square keeps its text inside', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await noPageOverflow(page);
  });
});

test('on a phone: no square, nothing sideways', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Phones only.');
  await page.goto('/en/');
  await noPageOverflow(page);
  await expect(page.locator('main [data-part="square"]')).toBeHidden();
});

test('the home page adds no script to its page', async ({ page }) => {
  const scripts = async (path: string) => {
    await page.goto(path);
    return page.locator('script[src]').count();
  };
  expect(await scripts('/en/')).toBe(await scripts('/en/contact/'));
});
