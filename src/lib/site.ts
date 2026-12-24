// The site's address: the host's free one until the site has its own domain (decision 0040). Pages use relative links;
// feeds and the image shown when a link is shared need full addresses (0024, 0035).
export const siteOrigin = 'https://portfolio.abdellahjebar.workers.dev';

// The mark's files (decision 0035), made by scripts/identity.mjs into public/: the same for every page.
export const siteIcons = {
  icon: [
    { url: '/favicon.ico', sizes: '32x32' },
    { url: '/icon.svg', type: 'image/svg+xml' },
  ],
  apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
};
export const siteManifest = '/manifest.webmanifest';
/** The browser's colour around the page: the paper of each theme (0002, 0006). */
export const themeColors = [
  { media: '(prefers-color-scheme: light)', color: '#f4f1e8' },
  { media: '(prefers-color-scheme: dark)', color: '#151410' },
];
/** The image shown when a link is shared: one for both languages, its text alternative in the page's language. */
export const socialImage = { url: '/og.png', width: 1200, height: 630 };
