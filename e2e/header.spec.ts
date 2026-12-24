// The header of decisions 0017, 0022 and 0036, at the widths of decision 0011, and the phone menu of 0022.
import { expect, test, type Page } from '@playwright/test';

const widths = [320, 360, 390, 639, 640, 768, 1024, 1279, 1280, 1440, 1920];

/** The visible targets of the header row, in the order of the page: name, menu or MENU, FR, EN. */
async function boxes(page: Page) {
  return page.locator('header > div').evaluate((row) =>
    Array.from(row.querySelectorAll('a, summary'))
      .filter((target) => target.getClientRects().length > 0 && !target.closest('details > div'))
      .map((target) => {
        const box = target.getBoundingClientRect();
        return {
          text: target.textContent?.trim() ?? '',
          left: box.left,
          right: box.right,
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

/** Phones of the test projects keep their own screen; desktop projects get a phone-sized one. */
async function phoneScreen(page: Page, isMobile: boolean) {
  if (!isMobile) await page.setViewportSize({ width: 360, height: 740 });
}

const menu = (page: Page) => page.locator('header details');
const summary = (page: Page) => page.locator('header summary');
const behindIsInert = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll('main, body > footer')).every(
      (part) => (part as HTMLElement).inert,
    ),
  );

test.describe('at every width', () => {
  // The widths are set here; the phone projects would repeat the same checks.
  test.skip(({ isMobile }) => isMobile, 'Widths are set in the test.');

  for (const width of widths) {
    for (const path of ['/fr/projets/', '/en/']) {
      test(`${path} at ${width} px: one row of 56 px, 44 px targets, nothing sideways`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        const header = await page.locator('header').boundingBox();
        expect(header?.height).toBe(56);
        const targets = await boxes(page);
        for (const target of targets) expect(target.height, target.text).toBeGreaterThanOrEqual(44);
        const [name, ...rest] = targets;
        // Every target on the one row.
        for (const target of rest)
          expect(Math.abs(target.middle - (name?.middle ?? 0)), target.text).toBeLessThan(1);

        // Some engines leave the scrollbar out of the width a media query reads, so at
        // exactly 640 px the page itself says which layout applies.
        const wide = await page.evaluate(() => matchMedia('(width >= 40rem)').matches);
        if (!wide) {
          // The name, MENU from column 3 of the four, FR / EN ending on column 4.
          expect(targets.map((target) => target.text)).toEqual([
            'Abdellah Jebar',
            'Menu',
            'FR',
            'EN',
          ]);
          const [, word, , en] = targets;
          const gutter = 28;
          const column = ((en?.right ?? 0) - (name?.left ?? 0) - 3 * gutter) / 4;
          expect(
            Math.abs((word?.left ?? 0) - ((name?.left ?? 0) + 2 * (column + gutter))),
          ).toBeLessThan(1);
        } else {
          // The menu in the middle of the space between the name and the language.
          expect(targets).toHaveLength(7);
          const space = await page.evaluate(() => {
            const box = (selector: string) =>
              document.querySelector(selector)?.getBoundingClientRect() ?? new DOMRect();
            return {
              before: box('header nav li:first-child a').left - box('header a').right,
              after:
                box('header div[class*="language"]').left - box('header nav li:last-child a').right,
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

  test('at 320 px with text at 200 %, the row wraps and nothing runs past the screen', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto('/fr/projets/');
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    const width = await page.evaluate(() => document.documentElement.clientWidth);
    for (const target of await boxes(page))
      expect(target.right, target.text).toBeLessThanOrEqual(width);
    await summary(page).click();
    const sizes = await page.evaluate(() => {
      const panel = document.querySelector('header details > div') as HTMLElement;
      return {
        header: document.querySelector('header')?.getBoundingClientRect().bottom ?? 0,
        top: panel.getBoundingClientRect().top,
        across: panel.scrollWidth - panel.clientWidth,
      };
    });
    expect(sizes.across).toBeLessThanOrEqual(0);
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            (document.querySelector('header details > div') as HTMLElement).getBoundingClientRect()
              .top,
        ),
      )
      .toBe(sizes.header);
  });
});

test('the keyboard reaches the skip link, the name, the menu, then the language', async ({
  page,
  browserName,
  isMobile,
}) => {
  test.skip(browserName === 'webkit', 'WebKit does not move focus to links with Tab by default.');
  test.skip(isMobile, 'The phone menu has its own test.');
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
  // The menu of the row and the phone menu both mark it.
  await expect(page.locator('header nav a[aria-current="page"]')).toHaveText([
    'À propos',
    'À propos',
  ]);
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

test('a menu link leads to its page and becomes the current one', async ({ page, isMobile }) => {
  await page.goto('/en/');
  if (isMobile) await summary(page).click();
  await page.locator('header').getByRole('link', { name: 'Writing' }).click();
  await page.waitForURL('**/en/writing/');
  await expect(page.locator('h1')).toHaveText('Writing');
  await expect(page.locator('header nav a[aria-current="page"]').first()).toHaveText('Writing');
});

test.describe('phone menu', () => {
  test('opens on MENU with the four pages, the current one in Klein, and the site links', async ({
    page,
    isMobile,
  }) => {
    await phoneScreen(page, isMobile);
    await page.goto('/fr/pratiques/');
    await expect(menu(page)).not.toHaveAttribute('open');
    await summary(page).click();
    await expect(menu(page)).toHaveAttribute('open');
    await expect(summary(page)).toHaveText('Menu');
    await expect(summary(page)).toHaveCSS('text-decoration-line', 'underline');
    const panel = page.locator('header details > div');
    await expect(panel.getByRole('navigation').getByRole('link')).toHaveText([
      'Projets',
      'Écrits',
      'Pratiques',
      'À propos',
    ]);
    const current = panel.locator('a[aria-current="page"]');
    await expect(current).toHaveText('Pratiques');
    const accent = await page.evaluate(() => {
      const probe = document.createElement('span');
      probe.style.color = 'var(--color-accent)';
      document.body.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    });
    await expect(current).toHaveCSS('color', accent);
    await expect(panel.getByRole('link', { name: /GitHub/ })).toBeVisible();
    await expect(panel.getByRole('link', { name: 'Contact' })).toBeVisible();
    await expect(panel.getByRole('link', { name: 'Colophon' })).toBeVisible();
    for (const link of await panel.getByRole('link').all())
      expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    // Each page on its row of 56 px.
    for (const link of await panel.getByRole('navigation').getByRole('listitem').all())
      expect((await link.boundingBox())?.height).toBe(56);
  });

  test('while open, the page behind neither scrolls, bounces nor answers', async ({
    page,
    isMobile,
  }) => {
    await phoneScreen(page, isMobile);
    await page.goto('/en/about/');
    await makeLong(page);
    await summary(page).click();
    await expect.poll(() => behindIsInert(page)).toBe(true);
    await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden');
    await expect(page.locator('header details > div')).toHaveCSS('overscroll-behavior-y', 'none');
    if (!isMobile) {
      await page.mouse.move(180, 600);
      await page.mouse.wheel(0, 800);
      await page.waitForTimeout(200);
      expect(await page.evaluate(() => scrollY)).toBe(0);
    }
    await page.keyboard.press('Escape');
    await expect(menu(page)).not.toHaveAttribute('open');
    await expect(summary(page)).toBeFocused();
    await expect.poll(() => behindIsInert(page)).toBe(false);
    await expect(page.locator('html')).toHaveCSS('overflow-y', 'scroll');
  });

  test('choosing a page closes the menu, the page being read too', async ({ page, isMobile }) => {
    await phoneScreen(page, isMobile);
    await page.goto('/fr/projets/');
    await summary(page).click();
    await page.locator('header details > div').getByRole('link', { name: 'Projets' }).click();
    await expect(menu(page)).not.toHaveAttribute('open');
    await expect.poll(() => behindIsInert(page)).toBe(false);
    await summary(page).click();
    await page.locator('header details > div').getByRole('link', { name: 'Écrits' }).click();
    await page.waitForURL('**/fr/ecrits/');
    await expect(page.locator('h1')).toHaveText('Écrits');
    await expect(menu(page)).not.toHaveAttribute('open');
    await expect.poll(() => behindIsInert(page)).toBe(false);
  });

  test('the menu covers the old page until the new one is there', async ({ page, isMobile }) => {
    await phoneScreen(page, isMobile);
    // A slow network: the new page's content comes half a second after the choice.
    await page.route('**/*.txt*', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.continue();
    });
    await page.goto('/fr/projets/');
    await summary(page).click();
    await expect.poll(() => behindIsInert(page)).toBe(true);
    // The title of the page in view at the moment the menu closes.
    await menu(page).evaluate((details) => {
      new MutationObserver(() => {
        if (!(details as HTMLDetailsElement).open)
          document.body.dataset.uncovered ??= document.querySelector('h1')?.textContent ?? '';
      }).observe(details, { attributeFilter: ['open'] });
    });
    await page.locator('header details > div').getByRole('link', { name: 'Écrits' }).click();
    await expect(menu(page)).not.toHaveAttribute('open');
    await expect(page.locator('body')).toHaveAttribute('data-uncovered', 'Écrits');
    await expect.poll(() => behindIsInert(page)).toBe(false);
  });

  test('the keyboard opens it and moves into it', async ({ page, browserName, isMobile }) => {
    test.skip(browserName === 'webkit', 'WebKit does not move focus to links with Tab by default.');
    await phoneScreen(page, isMobile);
    await page.goto('/fr/projets/');
    await summary(page).focus();
    await page.keyboard.press('Enter');
    await expect(menu(page)).toHaveAttribute('open');
    await page.keyboard.press('Tab');
    await expect(page.locator('header details > div a').first()).toBeFocused();
  });

  test.describe('screen sizes', () => {
    test.skip(({ isMobile }) => isMobile, 'Screen sizes are set in the test.');

    test('widening the window closes it', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto('/en/');
      await summary(page).click();
      await page.setViewportSize({ width: 1024, height: 740 });
      await expect(menu(page)).not.toHaveAttribute('open');
      await expect.poll(() => behindIsInert(page)).toBe(false);
      await expect(page.locator('html')).toHaveCSS('overflow-y', 'scroll');
    });

    test('on a short screen, the header stays in reach while it is open', async ({ page }) => {
      await page.setViewportSize({ width: 600, height: 400 });
      await page.goto('/en/about/');
      await makeLong(page);
      await summary(page).click();
      await page.evaluate(() => scrollTo(0, 600));
      await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
      expect(
        await page.locator('header').evaluate((header) => header.getBoundingClientRect().top),
      ).toBe(0);
    });
  });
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
    await expect(page.locator('html')).toHaveCSS('scroll-padding-top', '56px');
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

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in the ${colorScheme} theme: the header starts with the mark, 24 px high, in the accent, named Abdellah Jebar`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    for (const path of ['/fr/', '/en/writing/']) {
      await page.goto(path);
      const link = page.locator('header > div > a').first();
      await expect(link).toHaveAccessibleName('Abdellah Jebar');
      await expect(link).toHaveAttribute('href', path.startsWith('/fr') ? '/fr/' : '/en/');
      const mark = link.locator('svg');
      await expect(mark).toHaveAttribute('aria-hidden', 'true');
      expect((await mark.boundingBox())?.height).toBeCloseTo(24, 0);
      // The name is read, never shown.
      expect((await link.locator('span').boundingBox())?.width ?? 0).toBeLessThanOrEqual(1);
      const [fill, accent] = await mark.evaluate((svg) => [
        getComputedStyle(svg).color,
        getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim(),
      ]);
      const probe = await page.evaluate((colour) => {
        const element = document.createElement('i');
        element.style.color = colour;
        document.body.append(element);
        const value = getComputedStyle(element).color;
        element.remove();
        return value;
      }, accent);
      expect(fill).toBe(probe);
    }
  });
}
