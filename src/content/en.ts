import type { Dictionary } from './fr';

// English texts. Typed from the French file: a missing or extra key fails the type check.
export const en: Dictionary = {
  site: {
    name: 'Abdellah Jebar',
    description: 'Portfolio and engineering notebook.',
    socialAlt: 'The mark “aj”, paper on a Klein blue square, and the name Abdellah Jebar.',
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
    lead: "hi. I'm a backend software engineer who likes architecture and system design, with a soft spot for design and user interfaces.",
    text: 'Other than tech, I enjoy writing articles, watching movies, and listening to a lot of music.',
    contact: 'Contact',
    now: {
      label: 'Now',
      before: 'Learning tactical and strategic design, and building ',
      link: { label: 'Paraphe', href: 'https://github.com/abdellahjebar/paraphe' },
      after: ', a tool that tracks the approval of construction documents without a spreadsheet.',
      updated: '2026-12',
      updatedLabel: 'Updated {month}',
    },
    // The Klein square (0033): a quote, in English on both versions, and its author.
    square: {
      quote:
        "It's developers' (mis)understanding, not domain experts' knowledge, that gets released in production.",
      author: 'Alberto Brandolini',
    },
    peek: 'Peek',
    allProjects: 'All projects',
    allWriting: 'All writing',
  },
  empty: {
    label: 'Page under construction',
    writing: {
      line: "I'm still building this.",
      link: {
        label: 'You can find my writing on Hashnode',
        href: 'https://hashnode.com/@jebarAbdellah',
      },
    },
    projects: {
      line: "I'm still building this.",
      link: { label: 'You can find my work on GitHub', href: 'https://github.com/abdellahjebar' },
    },
    practices: {
      line: "I'm still building this.",
      link: {
        label: 'You can find my decision records here',
        href: 'https://github.com/abdellahjebar/portfolio/tree/main/docs/decisions',
      },
    },
    about: {
      line: "I'm still building this.",
      link: {
        label: 'You can find me on LinkedIn',
        href: 'https://www.linkedin.com/in/abdellah-jebar-929a70223/',
      },
    },
    colophon: {
      line: 'Still A/B testing this museum.',
      link: {
        label: 'You can follow it in the repository',
        href: 'https://github.com/abdellahjebar/portfolio',
      },
    },
  },
  placeholder:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
};
