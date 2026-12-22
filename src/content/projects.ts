// The project shown first on the home page (decision 0025). No project is published yet: a placeholder holds its
// place and leads to Projects. When projects get their own index, this returns the project chosen to show first.
import type { StaticImageData } from 'next/image';
import type { Locale } from '@/lib/i18n';
import { pathFor } from '@/lib/routes';
import cover from '../../content/projects/lorem/cover.png';

export type ProjectPreview = {
  title: string;
  year: string;
  summary: string;
  href: string;
  image: StaticImageData;
};

const placeholder: Record<Locale, Omit<ProjectPreview, 'href' | 'image'>> = {
  fr: {
    title: 'Lorem ipsum dolor',
    year: '2026',
    summary: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  en: {
    title: 'Lorem ipsum dolor',
    year: '2026',
    summary: 'Lorem ipsum dolor sit amet, consectetur.',
  },
};

export function featuredProject(locale: Locale): ProjectPreview {
  return { ...placeholder[locale], href: pathFor(locale, 'projects'), image: cover };
}
