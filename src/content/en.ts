import type { Dictionary } from './fr';

// English texts. Typed from the French file: a missing or extra key fails the type check.
export const en: Dictionary = {
  site: {
    name: 'Abdellah Jebar',
    description: 'Portfolio and engineering notebook.',
  },
  nav: { skip: 'Skip to content', label: 'Main navigation', menu: 'Menu' },
  footer: { fonts: 'Set in Satoshi, Zodiak and Geist Mono', pages: 'Pages', site: 'The site' },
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
  contact: { sentence: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  placeholder:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
};
