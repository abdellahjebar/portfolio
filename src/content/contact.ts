// The ways to reach the person (decisions 0021, 0035 and 0038). The address is written in clear only here: the build reads it and
// serves it as HTML entities (src/lib/email-link.ts). It will move to the site's own domain.
export const contact = {
  email: 'abdellah.jebar.st@gmail.com',
  github: 'https://github.com/abdellahjebar',
  linkedin: 'https://www.linkedin.com/in/abdellah-jebar-929a70223/',
  x: 'https://x.com/snsuscommunis',
  // The CV in each language (0038): the public version, without the phone number.
  cv: { en: '/cv/abdellah-jebar-cv-en.pdf', fr: '/cv/abdellah-jebar-cv-fr.pdf' },
} as const;
