// @vitest-environment node
import {
  articleIds,
  checkSlugs,
  newestFirst,
  parseFrontmatter,
  type Frontmatter,
} from './articles';
import { checkDrafts } from './collection';

const valid: Frontmatter = {
  title: 'Lorem ipsum',
  slug: 'lorem-ipsum',
  summary: 'Lorem ipsum dolor sit amet.',
  date: '2026-12-20',
  subjects: ['Architecture'],
};

describe('article frontmatter (0024)', () => {
  it('accepts a complete frontmatter, with or without an opening picture', () => {
    expect(parseFrontmatter('a.mdx', valid)).toEqual(valid);
    const withCover = { ...valid, cover: { alt: 'Lorem' } };
    expect(parseFrontmatter('a.mdx', withCover)).toEqual(withCover);
  });

  it('names the file and the field when one is missing or wrong', () => {
    const noTitle: Partial<Frontmatter> = { ...valid };
    delete noTitle.title;
    expect(() => parseFrontmatter('content/articles/x/fr.mdx', noTitle)).toThrow(
      /content\/articles\/x\/fr\.mdx: .*title/s,
    );
    expect(() => parseFrontmatter('a.mdx', { ...valid, date: '20/12/2026' })).toThrow(/date/);
    expect(() => parseFrontmatter('a.mdx', { ...valid, subjects: [] })).toThrow(/subjects/);
    expect(() => parseFrontmatter('a.mdx', { ...valid, cover: {} })).toThrow(/cover/);
  });

  it('refuses a name with capitals, accents or spaces', () => {
    for (const slug of ['Lorem', 'écrit', 'lorem ipsum', 'lorem--ipsum', '-lorem']) {
      expect(() => parseFrontmatter('a.mdx', { ...valid, slug }), slug).toThrow(/slug/);
    }
  });

  it('refuses a field it does not know', () => {
    expect(() => parseFrontmatter('a.mdx', { ...valid, author: 'someone' })).toThrow();
  });
});

describe('article names', () => {
  const article = (id: string, locale: 'fr' | 'en', slug: string) => ({
    id,
    locale,
    frontmatter: { ...valid, slug },
  });

  it('may be the same in two languages', () => {
    expect(() =>
      checkSlugs([article('a', 'fr', 'same'), article('a', 'en', 'same')]),
    ).not.toThrow();
  });

  it('may not be used twice in one language', () => {
    expect(() => checkSlugs([article('a', 'fr', 'same'), article('b', 'fr', 'same')])).toThrow(
      /content\/articles\/b\/fr\.mdx: the name "same" is already used by a/,
    );
  });
});

describe('the articles of the site', () => {
  it('each exist in French and in English', () => {
    expect(articleIds().length).toBeGreaterThan(0);
  });
});

describe('the newest articles (0025)', () => {
  const dated = (date: string) => ({ frontmatter: { ...valid, date } });

  it('puts the newest first, whatever the order given', () => {
    const list = [dated('2026-11-02'), dated('2026-12-21'), dated('2025-06-30')];
    expect(newestFirst(list).map((each) => each.frontmatter.date)).toEqual([
      '2026-12-21',
      '2026-11-02',
      '2025-06-30',
    ]);
  });

  it('leaves the list it is given unchanged', () => {
    const list = [dated('2026-01-01'), dated('2026-02-01')];
    newestFirst(list);
    expect(list.map((each) => each.frontmatter.date)).toEqual(['2026-01-01', '2026-02-01']);
  });
});

describe('drafts (0032)', () => {
  const entry = (locale: 'fr' | 'en', draft?: boolean) => ({
    id: 'a',
    locale,
    frontmatter: { slug: 'a', date: '2026-12-01', ...(draft === undefined ? {} : { draft }) },
  });

  it('may be drafts in both languages, or in none', () => {
    expect(() => checkDrafts('articles', [entry('fr', true), entry('en', true)])).not.toThrow();
    expect(() => checkDrafts('articles', [entry('fr'), entry('en', false)])).not.toThrow();
  });

  it('refuses an entry that is a draft in one language only', () => {
    expect(() => checkDrafts('articles', [entry('fr', true), entry('en')])).toThrow(
      /content\/articles\/a\/en\.mdx/,
    );
  });
});
