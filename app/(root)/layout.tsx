import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../globals.css';

// Root layout of `/` only. The language pages have their own root layout in app/[lang], so that <html lang>
// is right on every page (decision 0013).
export const metadata: Metadata = {
  title: 'Abdellah Jebar',
};

export default function ChoiceLayout({ children }: { children: ReactNode }) {
  return (
    // The page holds one link per language, each with its own lang attribute.
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
