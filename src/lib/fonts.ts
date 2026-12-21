import { GeistMono } from 'geist/font/mono';
import localFont from 'next/font/local';

// The three families of decisions 0001 and 0004, served from the site itself (decision 0015).
// Satoshi and Zodiak come from fonts/itf, written by scripts/fetch-fonts.mjs before each build; the build fails
// if they are missing. Next.js copies the files unchanged and writes fallback faces with matching metrics.
const satoshi = localFont({
  src: '../../fonts/itf/Satoshi-Variable.woff2',
  weight: '300 900',
  variable: '--font-satoshi',
  adjustFontFallback: 'Arial',
});

const zodiak = localFont({
  src: '../../fonts/itf/Zodiak-Variable.woff2',
  weight: '100 900',
  variable: '--font-zodiak',
  adjustFontFallback: 'Times New Roman',
  preload: false, // announcements and quotes only: not on every page
});

// Classes that define --font-satoshi, --font-zodiak and --font-geist-mono, for the <html> element.
export const fontVariables = [satoshi.variable, zodiak.variable, GeistMono.variable].join(' ');
