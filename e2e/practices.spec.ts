// The Practices pages (decisions 0028 and 0030) and the diagram (decision 0029) at the widths of decision 0011: the
// order of the list page, every domain reachable with its count, every practice with its proof or the words that say
// there is none, the diagram's layout chosen by its own width, its text size and contrast in both themes, large text
// and zoom, both languages.
import { expect, test, type Page } from '@playwright/test';
import { getDictionary } from '../src/content/dictionaries';
import { contact } from '../src/content/contact';
import {
  domainHistory,
  domainPath,
  getPractices,
  history,
  type Domain,
} from '../src/content/practices';
import { locales } from '../src/lib/i18n';
import { pathFor } from '../src/lib/routes';

const widths = [320, 360, 390, 639, 640, 768, 1024, 1279, 1280, 1440, 1920];

/** The domain that holds the diagram, and its address in each language. */
function withDiagram(locale: (typeof locales)[number]): Domain {
  const found = getPractices(locale).domains.find((domain) => domain.diagram);
  if (!found) throw new Error('a domain holds the diagram');
  return found;
}
const diagramPaths = locales.map((locale) => domainPath(locale, withDiagram(locale)));
const allPaths = locales.flatMap((locale) => [
  pathFor(locale, 'practices'),
  ...getPractices(locale).domains.map((domain) => domainPath(locale, domain)),
]);

async function noPageOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'the page scrolls sideways').toBeLessThanOrEqual(0);
}

/** The diagram on show: the one SVG of the figure with a width, once layout has settled. */
async function shownDiagram(page: Page) {
  return page.locator('main figure').evaluate(
    (figure) =>
      new Promise<{
        count: number;
        width: number;
        figure: number;
        smallest: number;
      }>((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            const shown = Array.from(figure.querySelectorAll('svg')).filter(
              (svg) => svg.getBoundingClientRect().width > 0,
            );
            const svg = shown[0];
            resolve({
              count: shown.length,
              width: svg?.getBoundingClientRect().width ?? 0,
              figure: figure.getBoundingClientRect().width,
              smallest: Math.min(
                ...Array.from(svg?.querySelectorAll('text') ?? []).map((text) =>
                  parseFloat(getComputedStyle(text).fontSize),
                ),
              ),
            });
          }),
        ),
      ),
  );
}

test.describe('at every width', () => {
  test.skip(({ isMobile }) => isMobile, 'Widths are set in the test.');

  for (const width of widths) {
    test(`${diagramPaths[0]} at ${width} px: one diagram at full size, its text 12 px or more`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(diagramPaths[0] as string);
      await noPageOverflow(page);
      const diagram = await shownDiagram(page);
      expect(diagram.count).toBe(1);
      // The wide layout when the figure holds its 688 px, the vertical one of 264 px below; never scaled.
      expect(diagram.width).toBe(diagram.figure >= 688 ? 688 : 264);
      expect(diagram.width).toBeLessThanOrEqual(diagram.figure);
      expect(diagram.smallest).toBeGreaterThanOrEqual(12);
    });
  }
});

for (const locale of locales) {
  const words = getDictionary(locale).practices;
  const content = getPractices(locale);

  test(`/${locale}/: the list page in order, every domain with its count`, async ({ page }) => {
    await page.goto(pathFor(locale, 'practices'));
    await expect(page.locator('main h1')).toHaveText(getDictionary(locale).pages.practices.title);
    await expect(page.locator('main h2')).toHaveText([
      words.principles,
      words.domains,
      words.reading,
      words.changes,
    ]);
    await expect(page.locator('main time').first()).toHaveAttribute(
      'datetime',
      content.page.updated,
    );
    await expect(page.locator(`main a[href="${history}"]`)).toHaveCount(1);
    await expect(page.locator('main ol li[id^="principle-"]')).toHaveCount(
      content.page.principles.length,
    );
    const rows = page.locator('main section[aria-labelledby="domains"] li');
    await expect(rows).toHaveCount(content.domains.length);
    for (const [i, domain] of content.domains.entries()) {
      const row = rows.nth(i);
      await expect(row.locator('a')).toHaveAttribute('href', domainPath(locale, domain));
      await expect(row.locator('a')).toHaveText(domain.name);
      await expect(row).toContainText(String(i + 1).padStart(2, '0'));
      await expect(row).toContainText(String(domain.practices.length));
    }
  });

  for (const domain of content.domains) {
    test(`${domainPath(locale, domain)}: margin links, practices in order, a proof or the words for none`, async ({
      page,
    }) => {
      const response = await page.goto(domainPath(locale, domain));
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toHaveText(domain.name);
      await expect(page.locator(`main a[href="${pathFor(locale, 'practices')}"]`)).toContainText(
        words.all,
      );
      await expect(page.locator(`main a[href="${domainHistory(domain.file)}"]`)).toHaveCount(1);
      await expect(page.locator('main time').first()).toHaveAttribute('datetime', domain.updated);
      const practices = page.locator('main article article');
      await expect(practices).toHaveCount(domain.practices.length);
      for (const [i, practice] of domain.practices.entries()) {
        const entry = practices.nth(i);
        await expect(entry).toHaveAttribute('id', `practice-${i + 1}`);
        if (practice.proof) {
          await expect(entry.locator('dd a').first()).toHaveAttribute('href', practice.proof.href);
          expect(
            practice.proof.href.startsWith(`${contact.github}/`) ||
              practice.proof.href.startsWith(pathFor(locale, 'writing')),
          ).toBe(true);
        } else {
          await expect(entry.locator('dd').first()).toHaveText(words.noProof);
        }
        const serves = entry.locator('dd a').last();
        await expect(serves).toHaveAttribute(
          'href',
          `${pathFor(locale, 'practices')}#principle-${practice.serves}`,
        );
      }
    });
  }

  test(`/${locale}/: every principle a practice serves exists on the list page`, async ({
    page,
  }) => {
    await page.goto(pathFor(locale, 'practices'));
    for (const domain of content.domains)
      for (const practice of domain.practices)
        await expect(page.locator(`[id="principle-${practice.serves}"]`)).toHaveCount(1);
  });

  test(`/${locale}/: the language switch leads to the same domain in the other language`, async ({
    page,
  }) => {
    const domain = content.domains[0] as Domain;
    await page.goto(domainPath(locale, domain));
    for (const other of locales) {
      const twin = getPractices(other).domains.find((d) => d.file === domain.file) as Domain;
      await expect(page.locator(`header a[hreflang="${other}"]`).first()).toHaveAttribute(
        'href',
        domainPath(other, twin),
      );
    }
  });

  test(`/${locale}/: the diagram has a title, a description and a text description`, async ({
    page,
  }) => {
    const domain = withDiagram(locale);
    const diagram = domain.diagram as NonNullable<Domain['diagram']>;
    await page.goto(domainPath(locale, domain));
    const svgs = page.locator('main figure svg[role="img"]');
    await expect(svgs).toHaveCount(2);
    for (const svg of await svgs.all()) {
      const title = await svg.getAttribute('aria-labelledby');
      const description = await svg.getAttribute('aria-describedby');
      await expect(page.locator(`[id="${title}"]`)).toHaveText(diagram.title);
      await expect(page.locator(`[id="${description}"]`)).toHaveText(diagram.description);
    }
    const details = page.locator('main figure details');
    await expect(details.locator('summary')).toHaveText(words.textDescription);
    await details.locator('summary').click();
    await expect(details.locator('li')).toHaveCount(diagram.steps.length);
    await expect(page.locator('main figure figcaption')).toHaveText(diagram.caption);
  });

  test(`/${locale}/: every link and the text description 44 px high`, async ({ page }) => {
    for (const path of [pathFor(locale, 'practices'), domainPath(locale, withDiagram(locale))]) {
      await page.goto(path);
      for (const target of await page.locator('main a, main summary').all()) {
        // Rounded to the hundredth: Firefox can report 43.99998 for a box of 44 px placed at a fractional position.
        const height = Math.round(((await target.boundingBox())?.height ?? 0) * 100) / 100;
        expect(height, `${path}: ${await target.innerText()}`).toBeGreaterThanOrEqual(44);
      }
    }
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in the ${colorScheme} theme: text at 4.5:1, lines and arrowheads at 3:1`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ colorScheme });
    for (const path of [
      pathFor('en', 'practices'),
      ...diagramPaths,
      domainPath('en', getPractices('en').domains[0] as Domain),
    ]) {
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
        const ratio = (a: string, b: string) => {
          const [x, y] = [luminance(rgb(a)), luminance(rgb(b))];
          return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
        };
        const backgroundOf = (element: Element | null): string => {
          for (let node = element; node; node = node.parentElement) {
            const colour = getComputedStyle(node).backgroundColor;
            if (colour !== 'rgba(0, 0, 0, 0)' && colour !== 'transparent') return colour;
          }
          return getComputedStyle(document.body).backgroundColor;
        };
        const paper = backgroundOf(main);
        let text = 21;
        for (const element of Array.from(
          main.querySelectorAll('p, h1, h2, h3, a, time, li, dt, dd'),
        )) {
          if (!element.textContent?.trim()) continue;
          text = Math.min(text, ratio(getComputedStyle(element).color, backgroundOf(element)));
        }
        let svgText = 21;
        for (const element of Array.from(main.querySelectorAll('figure svg text')))
          svgText = Math.min(svgText, ratio(getComputedStyle(element).fill, paper));
        let lines = 21;
        for (const element of Array.from(main.querySelectorAll('figure svg rect, figure svg path')))
          lines = Math.min(lines, ratio(getComputedStyle(element).stroke, paper));
        return { text, svgText, lines };
      });
      expect(worst.text, path).toBeGreaterThanOrEqual(4.5);
      if (diagramPaths.includes(path)) {
        expect(worst.svgText, path).toBeGreaterThanOrEqual(4.5);
        expect(worst.lines, path).toBeGreaterThanOrEqual(3);
      }
    }
  });
}

test.describe('large text and zoom', () => {
  test.skip(({ isMobile }) => isMobile, 'Sizes are set in the test.');

  for (const path of allPaths) {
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

test('on a phone: nothing sideways, the vertical diagram', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Phones only.');
  for (const path of allPaths) {
    await page.goto(path);
    await noPageOverflow(page);
  }
  await page.goto(diagramPaths[0] as string);
  expect((await shownDiagram(page)).width).toBe(264);
});

test('the diagram never uses the fill accent, which fails on the dark paper', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto(diagramPaths[0] as string);
  const colours = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const used = Array.from(document.querySelectorAll('main figure svg *')).flatMap((node) => {
      const style = getComputedStyle(node);
      return [style.stroke, style.fill];
    });
    return { fill: root.getPropertyValue('--color-accent-fill').trim(), used };
  });
  const toRgb = (hex: string) =>
    `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;
  expect(colours.used).not.toContain(toRgb(colours.fill));
});

test('the Practices pages add no script to their pages', async ({ page }) => {
  const scripts = async (path: string) => {
    await page.goto(path);
    return page.locator('script[src]').count();
  };
  const contactScripts = await scripts('/fr/contact/');
  expect(await scripts('/fr/pratiques/')).toBe(contactScripts);
  expect(await scripts(diagramPaths[1] as string)).toBe(contactScripts);
});
