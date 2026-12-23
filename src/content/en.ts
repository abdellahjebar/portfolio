import type { Dictionary } from './fr';

// English texts. Typed from the French file: a missing or extra key fails the type check.
export const en: Dictionary = {
  site: {
    name: 'Abdellah Jebar',
    description: 'Portfolio and engineering notebook.',
  },
  nav: { skip: 'Skip to content', label: 'Main navigation', menu: 'Menu' },
  footer: {
    pages: 'Pages',
    site: 'The site',
    feed: 'RSS feed',
  },
  pages: {
    projects: { title: 'Projects', description: 'Lorem ipsum dolor sit amet.' },
    writing: { title: 'Writing', description: 'Lorem ipsum dolor sit amet.' },
    practices: { title: 'Practices', description: 'Lorem ipsum dolor sit amet.' },
    about: { title: 'About', description: 'Lorem ipsum dolor sit amet.' },
    colophon: { title: 'Colophon', description: 'Lorem ipsum dolor sit amet.' },
    contact: { title: 'Contact', description: 'Lorem ipsum dolor sit amet.' },
  },
  article: {
    previous: 'Previous',
    next: 'Next',
    subjects: 'Subjects',
    around: 'Other articles',
    feed: 'Writing by Abdellah Jebar',
  },
  project: {
    year: 'Year',
    role: 'Role',
    stack: 'Stack',
    links: 'Links',
    repository: 'Repository',
    site: 'Site',
    around: 'Other projects',
  },
  lists: { articles: 'All articles', projects: 'All projects' },
  practices: {
    updated: 'Updated',
    history: 'History',
    principles: 'Principles',
    why: 'Why.',
    how: 'How.',
    proof: 'Proof',
    source: 'Source',
    serves: 'Serves',
    principle: 'Principle',
    reading: 'Reading',
    shelf: 'Books on my shelf',
    cited: 'Cited in my decisions',
    changes: 'Changes',
    textDescription: 'Text description',
    domains: 'Domains',
    all: 'All practices',
    noProof: 'No public proof yet',
    count: { one: 'practice', other: 'practices' },
  },
  contact: { sentence: 'Happy to hear from you.' },
  home: {
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    square: {
      label: 'Lorem',
      text: 'Lorem ipsum dolor sit amet. Consectetur adipiscing elit sed do.',
    },
    peek: 'Peek',
    allProjects: 'All projects',
    allWriting: 'All writing',
  },
  placeholder:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
};
