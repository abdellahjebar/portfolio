// French texts. The French file is the reference: the English file must have exactly the same keys.
export const fr = {
  site: {
    name: 'Abdellah Jebar',
    description: "Portfolio et carnet d'ingénierie.",
  },
  // Header (0017, 0022): the skip link, the name of the menu for screen readers, the word that opens it on phones.
  nav: { skip: 'Aller au contenu', label: 'Navigation principale', menu: 'Menu' },
  // Footer (0017): the line naming the fonts, and the titles of its two lists.
  footer: {
    fonts: 'Composé en Satoshi, Zodiak et Geist Mono',
    pages: 'Pages',
    site: 'Le site',
    feed: 'Flux RSS',
  },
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
  project: {
    year: 'Année',
    role: 'Rôle',
    stack: 'Outils',
    links: 'Liens',
    repository: 'Dépôt',
    site: 'Site',
    around: 'Autres projets',
  },
  lists: { articles: 'Tous les articles', projects: 'Tous les projets' },
  // Practices (0028): the words around the content of src/content/practices.ts.
  practices: {
    updated: 'Mis à jour le',
    history: 'Historique',
    principles: 'Principes',
    why: 'Pourquoi.',
    how: 'Comment.',
    proof: 'Preuve',
    source: 'Source',
    serves: 'Sert',
    principle: 'Principe',
    reading: 'Lectures',
    shelf: 'Livres de ma bibliothèque',
    cited: 'Cités dans mes décisions',
    changes: 'Changements',
    textDescription: 'Description texte',
    domains: 'Domaines',
    all: 'Toutes les pratiques',
    noProof: 'Pas encore de preuve publique',
    count: { one: 'pratique', other: 'pratiques' },
  },
  contact: { sentence: 'Au plaisir de vous lire.' },
  // Home page (0025): the introduction and the Klein square are placeholders until they are written.
  home: {
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    square: {
      label: 'Lorem',
      text: 'Lorem ipsum dolor sit amet. Consectetur adipiscing elit sed do.',
    },
    peek: 'Aperçu',
    allProjects: 'Tous les projets',
    allWriting: 'Tous les écrits',
  },
  placeholder:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
} as const;

type Widen<T> = { readonly [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

/** The shape every language must follow, taken from the French texts. */
export type Dictionary = Widen<typeof fr>;
