// The site's address. Pages use relative links; feeds need full addresses (0024). Replaced once the host and domain
// are chosen.
export const siteOrigin = 'https://example.invalid';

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
