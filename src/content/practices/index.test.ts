// The checks on the Practices pages (decisions 0028 and 0030): domains in order with their own names, a proof that is
// optional but always the owner's public work, principles that exist, both languages saying the same thing, the date
// of the last update from the newest change.
import { describe, expect, it } from 'vitest';
import { locales, type Locale } from '@/lib/i18n';
import { contact } from '../contact';
import { decisions } from './decisions';
import {
  checkSameShape,
  domainAlternates,
  domainHistory,
  domainPath,
  getDomain,
  getPractices,
  history,
  parsePractices,
  publishedPractices,
  repository,
  type Practices,
} from './index';

type Raw = Record<string, unknown> & { practices: Record<string, unknown>[] };

const page = (locale: Locale) => structuredClone(getPractices(locale).page);
const domains = (locale: Locale): Record<string, Raw> =>
  Object.fromEntries(
    getPractices(locale).domains.map((domain) => {
      const raw = structuredClone(domain) as Partial<typeof domain>;
      delete raw.file;
      delete raw.number;
      return [domain.file, raw as unknown as Raw];
    }),
  );

function withFirst(change: (domain: Raw) => void, locale: Locale = 'en') {
  const all = domains(locale);
  const first = Object.values(all)[0] as Raw;
  change(first);
  return () => parsePractices(locale, page(locale), all);
}

describe('drafts (0032)', () => {
  for (const locale of locales) {
    it(`${locale}: the placeholder domains are drafts, left out of the published build`, () => {
      expect(publishedPractices(getPractices(locale), false).domains).toEqual([]);
    });
  }

  it('numbers the published domains again in order', () => {
    const written = getPractices('en');
    const [first, second, ...rest] = written.domains;
    const mixed = {
      page: written.page,
      domains: [{ ...first!, draft: true }, { ...second!, draft: false }, ...rest],
    };
    const shown = publishedPractices(mixed, false).domains;
    expect(shown.map((domain) => [domain.file, domain.number])).toEqual([[second!.file, 1]]);
  });
});

describe('the pages as written', () => {
  for (const locale of locales) {
    it(`${locale}: four or five principles, the domains numbered in order, every proof the owner's`, () => {
      const { page: list, domains: all } = getPractices(locale);
      expect(list.principles.length).toBeGreaterThanOrEqual(4);
      expect(list.principles.length).toBeLessThanOrEqual(5);
      expect(all.map((domain) => domain.number)).toEqual(all.map((_, i) => i + 1));
      for (const practice of all.flatMap((domain) => domain.practices)) {
        if (practice.proof) expect(practice.proof.href.startsWith(`${contact.github}/`)).toBe(true);
        expect(practice.serves).toBeLessThanOrEqual(list.principles.length);
      }
      expect(list.updated).toBe(list.changes[0]?.date);
    });
  }

  it('links each history to the files it is written in', () => {
    expect(repository).toBe('https://github.com/abdellahjebar/portfolio');
    expect(history).toBe(`${repository}/commits/main/src/content/practices`);
    expect(domainHistory('decisions')).toBe(
      `${repository}/commits/main/src/content/practices/decisions.ts`,
    );
  });

  it('draws the real example of a decision on the Decisions page', () => {
    const steps = getDomain('en', decisions.en.slug)?.diagram?.steps ?? [];
    expect(steps.flatMap((step) => (step.ref ? [step.ref] : []))).toEqual([
      '#107 · #108',
      '#109 · #110',
    ]);
  });

  it('pairs each domain with its twin in the other language', () => {
    const pairs = domainAlternates();
    for (const domain of getPractices('fr').domains) {
      const twin = getPractices('en').domains.find((d) => d.file === domain.file);
      expect(twin).toBeDefined();
      if (twin)
        expect(pairs[domainPath('fr', domain)]).toEqual({
          fr: domainPath('fr', domain),
          en: domainPath('en', twin),
        });
    }
  });
});

describe('a practice', () => {
  it('may have no proof', () => {
    expect(
      withFirst((domain) => {
        delete domain.practices[0]?.proof;
      }),
    ).not.toThrow();
  });

  it("takes a proof from any of the owner's public repositories, or an article of the same language", () => {
    for (const href of [`${contact.github}/paraphe`, '/en/writing/first-article/']) {
      expect(
        withFirst((domain) => {
          domain.practices[0] = { ...domain.practices[0], proof: { label: 'x', href } };
        }),
        href,
      ).not.toThrow();
    }
  });

  it("refuses a proof outside the owner's work, not on https, or an article of the other language", () => {
    for (const href of [
      'https://github.com/someone/else/blob/main/a.ts',
      'https://example.com/abdellahjebar/portfolio/',
      'http://github.com/abdellahjebar/portfolio/issues/1',
      '/fr/ecrits/premier-article/',
      '/en/writing/Bad_Name/',
    ]) {
      expect(
        withFirst((domain) => {
          domain.practices[0] = { ...domain.practices[0], proof: { label: 'x', href } };
        }),
        href,
      ).toThrow();
    }
  });

  it('refuses a principle that does not exist', () => {
    expect(
      withFirst((domain) => {
        domain.practices[0] = { ...domain.practices[0], serves: 9 };
      }),
    ).toThrow(/principle 9/);
  });
});

describe('a domain', () => {
  it('needs a name as a page segment, used once', () => {
    expect(
      withFirst((domain) => {
        domain.slug = 'Bad Name';
      }),
    ).toThrow(/slug/);
    const all = domains('en');
    const [a, b] = Object.values(all) as [Raw, Raw];
    b.slug = a.slug;
    expect(() => parsePractices('en', page('en'), all)).toThrow(/used twice/);
  });

  it('needs at least one practice', () => {
    expect(
      withFirst((domain) => {
        domain.practices = [];
      }),
    ).toThrow(/practices/);
  });

  it('cannot be updated after the list page', () => {
    expect(
      withFirst((domain) => {
        domain.updated = '2099-01-01';
      }),
    ).toThrow(/updated after/);
  });
});

describe('the list page', () => {
  it('keeps its changes newest first, and dates itself from the newest', () => {
    const list = page('en');
    list.changes.reverse();
    expect(() => parsePractices('en', list, domains('en'))).toThrow(/newest first/);
    const other = page('en');
    other.updated = '2026-01-01';
    expect(() => parsePractices('en', other, domains('en'))).toThrow(/newest change/);
  });
});

describe('both languages', () => {
  const both = (): Record<Locale, Practices> => ({
    en: structuredClone(getPractices('en')),
    fr: structuredClone(getPractices('fr')),
  });

  it('say the same thing', () => {
    expect(() => checkSameShape(both())).not.toThrow();
  });

  it('refuse a practice one language has and the other has not', () => {
    const all = both();
    all.fr.domains[0]?.practices.pop();
    expect(() => checkSameShape(all)).toThrow(/fr/);
  });

  it('refuse a proof one language has and the other has not', () => {
    const all = both();
    const first = all.fr.domains.find((domain) => domain.practices[0]?.proof)?.practices[0];
    if (first) delete first.proof;
    expect(() => checkSameShape(all)).toThrow(/fr/);
  });

  it('refuse domains in another order', () => {
    const all = both();
    all.fr.domains.reverse();
    expect(() => checkSameShape(all)).toThrow(/fr/);
  });
});
