import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { fontVariables } from '@/lib/fonts';
import { siteIcons, siteManifest, siteOrigin, themeColors } from '@/lib/site';
import '../globals.css';

// Root layout of `/` only. The language pages have their own root layout in app/[lang], so that <html lang>
// is right on every page (decision 0013).
export const metadata: Metadata = {
  title: 'Abdellah Jebar',
  metadataBase: new URL(siteOrigin),
  icons: siteIcons,
  manifest: siteManifest,
};

// The page may extend under a notch; the grid keeps content inside the safe area (decision 0010). The browser's
// colour around the page is the paper of each theme (0035).
export const viewport: Viewport = { viewportFit: 'cover', themeColor: themeColors };

export default function ArrivalLayout({ children }: { children: ReactNode }) {
  return (
    // The page sends to English (0020); its two links carry their own lang attribute.
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
