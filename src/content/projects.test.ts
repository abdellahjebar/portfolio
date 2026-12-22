// @vitest-environment node
import { checkNames, pairsOf } from './collection';
import {
  checkFeatured,
  chooseShown,
  parseProject,
  projectIds,
  type ProjectFrontmatter,
} from './projects';
import { projectPath } from '@/lib/routes';

const valid: ProjectFrontmatter = {
  title: 'Lorem ipsum',
  slug: 'lorem-ipsum',
  summary: 'Lorem ipsum dolor sit amet.',
  date: '2026-12-01',
  stack: ['TypeScript'],
  cover: { alt: 'Lorem' },
};

describe('project frontmatter (0026)', () => {
  it('accepts the required fields alone, and with role, links and featured', () => {
    expect(parseProject('a.mdx', valid)).toEqual(valid);
    const full = {
      ...valid,
      role: 'Lorem',
      links: { repository: 'https://github.com/a/b', site: 'https://example.com/' },
      featured: true,
    };
    expect(parseProject('a.mdx', full)).toEqual(full);
  });

  it('names the file and the field when one is missing or wrong', () => {
    const noStack: Partial<ProjectFrontmatter> = { ...valid };
    delete noStack.stack;
    expect(() => parseProject('content/projects/x/fr.mdx', noStack)).toThrow(
      /content\/projects\/x\/fr\.mdx: .*stack/s,
    );
    expect(() => parseProject('a.mdx', { ...valid, stack: [] })).toThrow(/stack/);
    expect(() => parseProject('a.mdx', { ...valid, date: '01/12/2026' })).toThrow(/date/);
    expect(() => parseProject('a.mdx', { ...valid, role: '' })).toThrow(/role/);
  });

  it('needs an opening picture with its text', () => {
    const noCover: Partial<ProjectFrontmatter> = { ...valid };
    delete noCover.cover;
    expect(() => parseProject('a.mdx', noCover)).toThrow(/cover/);
    expect(() => parseProject('a.mdx', { ...valid, cover: {} })).toThrow(/cover/);
  });

  it('takes only full https addresses as links, and at least one', () => {
    for (const repository of [
      'http://github.com/a/b',
      'javascript:alert(1)',
      'github.com/a/b',
      '/a/b',
    ]) {
      expect(() => parseProject('a.mdx', { ...valid, links: { repository } }), repository).toThrow(
        /links/,
      );
    }
    expect(() => parseProject('a.mdx', { ...valid, links: {} })).toThrow(/links/);
    expect(() => parseProject('a.mdx', { ...valid, links: { demo: 'https://a.dev/' } })).toThrow();
  });

  it('refuses a name with capitals, accents or spaces, and a field it does not know', () => {
    for (const slug of ['Lorem', 'projet-é', 'lorem ipsum', '-lorem']) {
      expect(() => parseProject('a.mdx', { ...valid, slug }), slug).toThrow(/slug/);
    }
    expect(() => parseProject('a.mdx', { ...valid, subjects: ['Design'] })).toThrow();
  });
});

const entry = (id: string, locale: 'fr' | 'en', more: Partial<ProjectFrontmatter> = {}) => ({
  id,
  locale,
  frontmatter: { ...valid, slug: `${id}-${locale}`, ...more },
});

describe('project names', () => {
  it('may not be used twice in one language', () => {
    expect(() =>
      checkNames('projects', [
        entry('a', 'fr', { slug: 'same' }),
        entry('b', 'fr', { slug: 'same' }),
      ]),
    ).toThrow(/content\/projects\/b\/fr\.mdx: the name "same" is already used by a/);
  });

  it('pair each project with its address in the other language', () => {
    const pairs = pairsOf([entry('a', 'fr'), entry('a', 'en')], projectPath);
    const paths = { fr: '/fr/projets/a-fr/', en: '/en/projects/a-en/' };
    expect(pairs['/fr/projets/a-fr/']).toEqual(paths);
    expect(pairs['/en/projects/a-en/']).toEqual(paths);
    expect(() => pairsOf([entry('a', 'fr')], projectPath)).toThrow(/a is missing a language/);
  });
});

describe('the project shown first (0026)', () => {
  it('is the one marked featured, even when another is newer', () => {
    const list = [
      entry('new', 'en', { date: '2026-12-20' }),
      entry('old', 'en', { date: '2026-01-01', featured: true }),
    ];
    expect(chooseShown(list)?.id).toBe('old');
  });

  it('is the newest when none is marked, and nothing when there is no project', () => {
    const list = [
      entry('old', 'en', { date: '2026-01-01' }),
      entry('new', 'en', { date: '2026-12-20' }),
    ];
    expect(chooseShown(list)?.id).toBe('new');
    expect(chooseShown([])).toBeUndefined();
  });

  it('is one project at most', () => {
    expect(() =>
      checkFeatured([entry('a', 'en', { featured: true }), entry('b', 'en', { featured: true })]),
    ).toThrow(/a, b are all marked featured/);
  });

  it('is marked in both languages or in neither', () => {
    expect(() => checkFeatured([entry('a', 'en', { featured: true }), entry('a', 'fr')])).toThrow(
      /content\/projects\/a\/fr\.mdx: featured in another language/,
    );
    expect(() =>
      checkFeatured([entry('a', 'en', { featured: true }), entry('a', 'fr', { featured: true })]),
    ).not.toThrow();
  });
});

describe('the projects of the site', () => {
  it('each exist in French and in English', () => {
    expect(projectIds().length).toBeGreaterThan(0);
  });
});
