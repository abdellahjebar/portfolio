// @vitest-environment node
// Checks the design tokens against the accepted records, and that Tailwind generates nothing beside them.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'tailwindcss';

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(here, 'tokens.css'), 'utf8');
const theme = css.slice(css.indexOf('@theme'), css.indexOf('@layer theme'));
const dark = css.slice(css.indexOf('prefers-color-scheme: dark'));

function token(name: string, source = theme): string {
  const match = new RegExp(`${name}:\\s*([^;]+);`).exec(source);
  if (!match?.[1]) throw new Error(`${name} is not declared`);
  return match[1].replace(/\/\*.*?\*\//g, '').trim();
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  const [r = 0, g = 0, b = 0] = channels.map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (darker + 0.05);
}

const rem = (value: string) => [...value.matchAll(/(-?[\d.]+)rem/g)].map((m) => Number(m[1]));

describe('colour (0002, 0006)', () => {
  const light = (name: string) => token(`--color-${name}`);
  const night = (name: string) => token(`--color-${name}`, dark);

  it('keeps the contrasts of the light theme', () => {
    expect(contrast(light('ink'), light('paper'))).toBeCloseTo(15.41, 2);
    expect(contrast(light('muted'), light('paper'))).toBeCloseTo(8.31, 2);
    expect(contrast(light('accent'), light('paper'))).toBeCloseTo(9.46, 2);
  });

  it('keeps the contrasts of the dark theme', () => {
    expect(contrast(night('ink'), night('paper'))).toBeCloseTo(13.69, 2);
    expect(contrast(night('muted'), night('paper'))).toBeCloseTo(8.32, 2);
    expect(contrast(night('accent'), night('paper'))).toBeCloseTo(9.15, 2);
  });

  it('keeps true Klein as a fill in both themes, with readable text on it', () => {
    expect(light('accent-fill')).toBe('#002fa7');
    expect(css.match(/--color-accent-fill:/g)).toHaveLength(1);
    expect(contrast(light('on-accent'), light('accent-fill'))).toBeCloseTo(9.46, 2);
  });

  it('gives the flat readable text in both themes (0017, 0018)', () => {
    expect(contrast(light('on-flat'), light('flat'))).toBeCloseTo(9.46, 2);
    expect(contrast(night('on-flat'), night('flat'))).toBeCloseTo(9.15, 2);
  });

  it('draws the scrollbar thumb from the ink, at least 3:1 against the paper (0018)', () => {
    const mix = (ink: string, paper: string, share: number) =>
      `#${[1, 3, 5]
        .map((start) => {
          const [a, b] = [ink, paper].map((hex) => parseInt(hex.slice(start, start + 2), 16)) as [
            number,
            number,
          ];
          return Math.round(a * share + b * (1 - share))
            .toString(16)
            .padStart(2, '0');
        })
        .join('')}`;
    for (const theme of [light, night]) {
      expect(theme('thumb')).toBe(mix(theme('ink'), theme('paper'), 0.5));
      expect(theme('thumb-hover')).toBe(mix(theme('ink'), theme('paper'), 0.75));
      expect(contrast(theme('thumb'), theme('paper'))).toBeGreaterThanOrEqual(3);
    }
  });

  it('uses no pure black or pure white', () => {
    expect(css).not.toMatch(/#(000000|ffffff|000|fff)\b/i);
  });

  it('draws the soft rule with the ink of each theme at 30 %', () => {
    expect(light('rule-soft')).toBe(`${light('ink')}4d`);
    expect(night('rule-soft')).toBe(`${night('ink')}4d`);
  });
});

describe('type (0001, 0006, 0007, 0008)', () => {
  it('uses the sizes of the type scale', () => {
    expect(token('--text-step-4')).toBe('clamp(2.3328rem, 2.2146rem + 0.5911vw, 2.7466rem)');
    expect(token('--text-step-3')).toBe('clamp(1.944rem, 1.8716rem + 0.3618vw, 2.1973rem)');
    expect(token('--text-step-2')).toBe('clamp(1.62rem, 1.5806rem + 0.1969vw, 1.7578rem)');
    expect(token('--text-step-1')).toBe('clamp(1.35rem, 1.3339rem + 0.0804vw, 1.4062rem)');
    expect(token('--text-step-0')).toBe('1.125rem');
    expect(token('--text-data')).toBe('0.875rem');
    expect(token('--text-label')).toBe('0.75rem');
  });

  it('interpolates each title between its sizes at 320 and 1440 px', () => {
    for (const step of [1, 2, 3, 4]) {
      const [min = 0, intercept = 0, max = 0] = rem(token(`--text-step-${step}`));
      const slope = Number(/([\d.]+)vw/.exec(token(`--text-step-${step}`))?.[1]);
      expect(intercept * 16 + (slope * 320) / 100).toBeCloseTo(min * 16, 0);
      expect(intercept * 16 + (slope * 1440) / 100).toBeCloseTo(max * 16, 0);
    }
  });

  it('sets reading text on the 28 px line and every fixed line height on the 4 px unit', () => {
    expect(token('--text-step-0--line-height')).toBe('1.75rem');
    for (const name of ['data', 'label']) {
      expect((rem(token(`--text-${name}--line-height`))[0] ?? 0.1) % 0.25).toBe(0);
    }
    for (const step of [1, 2, 3, 4]) {
      expect(token(`--text-step-${step}--line-height`)).toBe(
        `round(up, calc(var(--text-step-${step}) * 1.1), 0.25rem)`,
      );
    }
  });

  it('makes every weight 30 units lighter in the dark theme', () => {
    for (const name of ['reading', 'title', 'data', 'voice']) {
      const lightWeight = Number(token(`--font-weight-${name}`));
      expect(Number(token(`--font-weight-${name}`, dark))).toBe(lightWeight - 30);
    }
    expect(token('--font-weight-reading')).toBe('350');
    expect(token('--font-weight-title')).toBe('500');
  });
});

describe('space and grid (0007, 0009, 0010, 0011)', () => {
  it('keeps every space on the 4 px unit, and the larger ones on the 28 px line', () => {
    const steps = { 1: 0.25, 2: 0.5, 3: 0.75, 4: 1, 6: 1.5 };
    for (const [step, value] of Object.entries(steps)) {
      expect(token(`--spacing-${step}`)).toBe(`${value}rem`);
    }
    expect(token('--spacing-rhythm-1')).toBe('1.75rem');
    expect(token('--spacing-rhythm-2')).toBe('3.5rem');
    expect(token('--spacing-section')).toBe(
      'round(nearest, clamp(3.5rem, 2.5rem + 5vw, 7rem), 1.75rem)',
    );
  });

  it('uses the grid of decision 0010 and the breakpoints of 0011', () => {
    expect(token('--gutter')).toBe('1.75rem');
    expect(token('--container-measure')).toBe('30rem');
    expect(token('--container-content')).toBe('83rem');
    expect(token('--margin')).toBe(
      'round(nearest, clamp(1.25rem, 0.6071rem + 3.2143vw, 3.5rem), 0.25rem)',
    );
    expect(token('--breakpoint-md')).toBe('40rem');
    expect(token('--breakpoint-xl')).toBe('80rem');
  });
});

describe('motion (0014)', () => {
  it('uses the duration scale', () => {
    const durations = [0, 1, 2, 3, 4, 5, 6].map((step) => token(`--duration-${step}`));
    expect(durations).toEqual(['0ms', '80ms', '120ms', '180ms', '270ms', '400ms', '600ms']);
  });

  it('uses curves that never pass their end value', () => {
    const bezier = /cubic-bezier\(([^)]+)\)/
      .exec(token('--ease-enter'))?.[1]
      ?.split(',')
      .map(Number);
    expect(bezier).toEqual([0.23, 1, 0.32, 1]);
    const [, y1 = 0, , y2 = 0] = bezier ?? [];
    for (const y of [y1, y2]) expect(y).toBeGreaterThanOrEqual(0);
    for (const y of [y1, y2]) expect(y).toBeLessThanOrEqual(1);

    const stops = /linear\(([\s\S]+)\)/
      .exec(token('--ease-settle'))?.[1]
      ?.split(',')
      .map((stop) => Number(stop.trim().split(/\s+/)[0]));
    expect(stops?.[0]).toBe(0);
    expect(stops?.at(-1)).toBe(1);
    stops?.forEach((value, index) => {
      expect(value).toBeLessThanOrEqual(1);
      if (index > 0) expect(value).toBeGreaterThanOrEqual(stops[index - 1] ?? 0);
    });
  });
});

describe('Tailwind classes (0015)', () => {
  // Found the way Node finds any package, so the test does not depend on where this file sits.
  const tailwind = dirname(createRequire(import.meta.url).resolve('tailwindcss/package.json'));
  const compiled = compile(`@import 'tailwindcss';\n${css}`, {
    base: here,
    loadStylesheet: async (id, base) => {
      const path =
        id === 'tailwindcss'
          ? join(tailwind, 'index.css')
          : id.startsWith('tailwindcss/')
            ? join(tailwind, id.slice('tailwindcss/'.length))
            : resolve(base, id);
      return { path, base: dirname(path), content: readFileSync(path, 'utf8') };
    },
  });
  const generates = async (candidate: string) => {
    const selector = `.${candidate.replace(/[:[\]()]/g, (char) => `\\${char}`)}`;
    return (await compiled).build([candidate]).includes(selector);
  };

  it('generates the classes of the tokens', async () => {
    for (const candidate of [
      'bg-paper',
      'text-accent',
      'border-rule-soft',
      'font-text',
      'font-reading',
      'text-step-4',
      'p-2',
      'gap-rhythm-1',
      'py-section',
      'max-w-measure',
      'ease-settle',
      'md:p-4',
      'xl:gap-rhythm-2',
    ]) {
      expect(await generates(candidate), candidate).toBe(true);
    }
  });

  it('generates no class that would contradict a record', async () => {
    for (const candidate of [
      'rounded-lg',
      'rounded-sm',
      'shadow-md',
      'bg-red-500',
      'text-white',
      'p-5',
      'gap-7',
      'text-lg',
      'font-bold',
      'sm:p-2',
      'lg:p-2',
    ]) {
      expect(await generates(candidate), candidate).toBe(false);
    }
  });
});
