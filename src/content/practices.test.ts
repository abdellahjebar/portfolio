// The checks on the Practices page (decision 0028): nothing without a public proof, principles that exist, both
// languages saying the same thing, the date of the last update from the newest change.
import { describe, expect, it } from 'vitest';
import { locales } from '@/lib/i18n';
import {
  checkSameShape,
  getPractices,
  history,
  parsePractices,
  repository,
  type Practices,
} from './practices';

const valid = (): Practices => structuredClone(getPractices('en'));

describe('the page as written', () => {
  for (const locale of locales) {
    it(`${locale}: four or five principles, four sections, every practice proven in the repository`, () => {
      const page = getPractices(locale);
      expect(page.principles.length).toBeGreaterThanOrEqual(4);
      expect(page.principles.length).toBeLessThanOrEqual(5);
      expect(page.sections).toHaveLength(4);
      for (const practice of page.sections.flatMap((section) => section.practices)) {
        expect(practice.proof.href.startsWith(`${repository}/`), practice.proof.href).toBe(true);
        expect(practice.serves).toBeLessThanOrEqual(page.principles.length);
      }
      expect(page.updated).toBe(page.changes[0]?.date);
    });
  }

  it('links its history to the file it is written in', () => {
    expect(history).toBe(`${repository}/commits/main/src/content/practices.ts`);
    expect(repository).toBe('https://github.com/abdellahjebar/portfolio');
  });

  it('draws the real example of a decision in its diagram', () => {
    const refs = getPractices('en').diagram.steps.flatMap((step) => (step.ref ? [step.ref] : []));
    expect(refs).toEqual(['#107 · #108', '#109 · #110']);
  });
});

describe('a practice', () => {
  it('needs a proof', () => {
    const page = valid() as unknown as { sections: { practices: Record<string, unknown>[] }[] };
    delete page.sections[0]?.practices[0]?.proof;
    expect(() => parsePractices('en', page)).toThrow(/proof/);
  });

  it('refuses a proof outside the public repository, or not on https', () => {
    for (const href of [
      'https://github.com/someone/else/blob/main/a.ts',
      'https://example.com/abdellahjebar/portfolio/',
      'http://github.com/abdellahjebar/portfolio/issues/1',
    ]) {
      const page = valid();
      const first = page.sections[0]?.practices[0];
      if (first) first.proof.href = href;
      expect(() => parsePractices('en', page), href).toThrow();
    }
  });

  it('serves a principle that exists', () => {
    const page = valid();
    const first = page.sections[0]?.practices[0];
    if (first) first.serves = page.principles.length + 1;
    expect(() => parsePractices('en', page)).toThrow(/does not exist/);
  });
});

describe('the page', () => {
  it('keeps its changes newest first, the newest giving the date of the last update', () => {
    const late = valid();
    late.changes = [
      { date: '2026-12-01', text: 'a' },
      { date: '2026-12-20', text: 'b' },
    ];
    late.updated = '2026-12-01';
    expect(() => parsePractices('en', late)).toThrow(/newest first/);
    const stale = valid();
    stale.updated = '2026-01-01';
    expect(() => parsePractices('en', stale)).toThrow(/last update/);
  });

  it('holds four or five principles', () => {
    const page = valid();
    page.principles = page.principles.slice(0, 3);
    expect(() => parsePractices('en', page)).toThrow();
  });

  it('says the same thing in both languages', () => {
    expect(() => checkSameShape({ en: getPractices('en'), fr: getPractices('fr') })).not.toThrow();
    const other = valid();
    const first = other.sections[0]?.practices[0];
    if (first) first.proof.href = `${repository}/issues/1`;
    expect(() => checkSameShape({ en: getPractices('en'), fr: other })).toThrow(/fr/);
  });
});
