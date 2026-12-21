import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { fontVariables } from '@/lib/fonts';
import '../globals.css';

// Root layout of `/` only. The language pages have their own root layout in app/[lang], so that <html lang>
// is right on every page (decision 0013).
export const metadata: Metadata = {
  title: 'Abdellah Jebar',
};

// The page may extend under a notch; the grid keeps content inside the safe area (decision 0010).
export const viewport: Viewport = { viewportFit: 'cover' };

export default function ArrivalLayout({ children }: { children: ReactNode }) {
  return (
    // The page sends to English (0020); its two links carry their own lang attribute.
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
