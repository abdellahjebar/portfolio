// French texts. The French file is the reference: the English file must have exactly the same keys.
export const fr = {
  site: {
    name: 'Abdellah Jebar',
    description: "Portfolio et carnet d'ingénierie.",
  },
  // Header (0017, 0022): the skip link, the name of the menu for screen readers, the word that opens it on phones.
  nav: { skip: 'Aller au contenu', label: 'Navigation principale', menu: 'Menu' },
  // Footer (0017): the line naming the fonts, and the titles of its two lists.
  footer: { fonts: 'Composé en Satoshi, Zodiak et Geist Mono', pages: 'Pages', site: 'Le site' },
  // Page names (0017); descriptions and body are placeholders until the content is decided.
  pages: {
    projects: { title: 'Projets', description: 'Lorem ipsum dolor sit amet.' },
    writing: { title: 'Écrits', description: 'Lorem ipsum dolor sit amet.' },
    practices: { title: 'Pratiques', description: 'Lorem ipsum dolor sit amet.' },
    about: { title: 'À propos', description: 'Lorem ipsum dolor sit amet.' },
    colophon: { title: 'Colophon', description: 'Lorem ipsum dolor sit amet.' },
    contact: { title: 'Contact', description: 'Lorem ipsum dolor sit amet.' },
  },
  // Contact (0021): the sentence above the address, a placeholder until it is written.
  article: {
    previous: 'Précédent',
    next: 'Suivant',
    subjects: 'Sujets',
    around: 'Autres articles',
    feed: 'Écrits d’Abdellah Jebar',
  },
  contact: { sentence: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  placeholder:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
} as const;

type Widen<T> = { readonly [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

/** The shape every language must follow, taken from the French texts. */
export type Dictionary = Widen<typeof fr>;
