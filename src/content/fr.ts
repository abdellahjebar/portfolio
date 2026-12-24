// French texts. The French file is the reference: the English file must have exactly the same keys.
export const fr = {
  site: {
    name: 'Abdellah Jebar',
    description: "Portfolio et carnet d'ingénierie.",
    // The text of the social image (0035).
    socialAlt: 'Le signe « aj », en papier sur un carré bleu Klein, et le nom Abdellah Jebar.',
  },
  // Header (0017, 0022): the skip link, the name of the menu for screen readers, the word that opens it on phones.
  nav: { skip: 'Aller au contenu', label: 'Navigation principale', menu: 'Menu' },
  // Footer (0017): the line naming the fonts, and the titles of its two lists.
  footer: {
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
  // Home page (0025, 0031): the owner's introduction, a link to Contact, and what he is doing now, dated by its
  // month (yyyy-mm).
  home: {
    lead: "bonjour. Je suis ingénieur logiciel backend. J'aime l'architecture et la conception de systèmes, et j'ai un faible pour le design et les interfaces.",
    text: "En dehors de la technique, j'écris des articles, je regarde des films et j'écoute beaucoup de musique.",
    contact: 'Contact',
    now: {
      label: 'En ce moment',
      before: 'Apprendre le design tactique et stratégique, et construire ',
      link: { label: 'Paraphe', href: 'https://github.com/abdellahjebar/paraphe' },
      after: ', un outil qui suit la validation des documents de chantier sans tableur.',
      updated: '2026-12',
      updatedLabel: 'Mis à jour en {month}',
    },
    // The Klein square (0033): a quote, in English on both versions, and its author.
    square: {
      quote:
        "It's developers' (mis)understanding, not domain experts' knowledge, that gets released in production.",
      author: 'Alberto Brandolini',
    },
    peek: 'Aperçu',
    allProjects: 'Tous les projets',
    allWriting: 'Tous les écrits',
  },
  // Empty pages (0032, 0034): while nothing is published on a page, one line in the owner's words and a link to where the
  // work lives. The Colophon line in French is the owner's to write: a placeholder until then.
  empty: {
    label: 'Page en construction',
    writing: {
      line: 'Je construis encore cette page.',
      link: {
        label: 'Tu peux lire mes articles sur Hashnode',
        href: 'https://hashnode.com/@jebarAbdellah',
      },
    },
    projects: {
      line: 'Je construis encore cette page.',
      link: {
        label: 'Tu peux voir mon travail sur GitHub',
        href: 'https://github.com/abdellahjebar',
      },
    },
    practices: {
      line: 'Je construis encore cette page.',
      link: {
        label: 'Tu peux lire mes fiches de décision ici',
        href: 'https://github.com/abdellahjebar/portfolio/tree/main/docs/decisions',
      },
    },
    about: {
      line: 'Je construis encore cette page.',
      link: {
        label: 'Tu peux me trouver sur LinkedIn',
        href: 'https://www.linkedin.com/in/abdellah-jebar-929a70223/',
      },
    },
    colophon: {
      line: 'Lorem ipsum dolor sit amet.',
      link: {
        label: 'Tu peux le suivre dans le dépôt',
        href: 'https://github.com/abdellahjebar/portfolio',
      },
    },
  },
  placeholder:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
} as const;

type Widen<T> = { readonly [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

/** The shape every language must follow, taken from the French texts. */
export type Dictionary = Widen<typeof fr>;
