// French texts. The French file is the reference: the English file must have exactly the same keys.
export const fr = {
  site: {
    name: 'Abdellah Jebar',
    description: "Portfolio et carnet d'ingénierie.",
  },
} as const;

type Widen<T> = { readonly [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

/** The shape every language must follow, taken from the French texts. */
export type Dictionary = Widen<typeof fr>;
