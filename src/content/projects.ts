// The projects (decision 0026). Each one is a folder of content/projects/, named by its identifier, holding fr.mdx,
// en.mdx, its opening picture cover.png and its other pictures, as articles. The checks are shared with articles
// (collection.ts); one more rule: at most one project is marked to show first on the home page.
import type { MDXContent } from 'mdx/types';
import type { StaticImageData } from 'next/image';
import { z } from 'zod';
import { locales, type Locale } from '@/lib/i18n';
import { published } from '@/lib/drafts';
import { projectPath } from '@/lib/routes';
import {
  checkDrafts,
  checkNames,
  entryIds,
  findWithNeighbours,
  newestFirst,
  pairsOf,
  parseWith,
  slugField,
  type Entry,
} from './collection';

/** A full address on the web; https only, so no other scheme reaches a link. */
const link = z.url({ protocol: /^https$/, hostname: z.regexes.domain });

export const projectSchema = z.strictObject({
  title: z.string().min(1),
  slug: slugField,
  summary: z.string().min(1),
  date: z.iso.date(),
  stack: z.array(z.string().min(1)).min(1),
  cover: z.strictObject({ alt: z.string().min(1) }),
  role: z.string().min(1).optional(),
  links: z
    .strictObject({ repository: link.optional(), site: link.optional() })
    .refine((links) => links.repository ?? links.site, 'give a repository, a site or both')
    .optional(),
  featured: z.boolean().optional(),
  /** Left out of the published build (0032). */
  draft: z.boolean().optional(),
});

export type ProjectFrontmatter = z.infer<typeof projectSchema>;

export type Project = {
  id: string;
  locale: Locale;
  frontmatter: ProjectFrontmatter;
  Content: MDXContent;
  cover: { image: StaticImageData; alt: string };
};

type Checked = Entry<Pick<ProjectFrontmatter, 'slug' | 'date' | 'featured'>>;

/** Every project's identifier. Each must exist in every language. */
export function projectIds(): string[] {
  return entryIds('projects');
}

/** Checks a project's frontmatter; the message names the file and the field. */
export function parseProject(file: string, value: unknown): ProjectFrontmatter {
  return parseWith(projectSchema, file, value);
}

/**
 * Fails when more than one project is marked to show first, or when a project is marked in one language and not in
 * the other: the home page shows the same project in both.
 */
export function checkFeatured(projects: Checked[]): void {
  const marked = new Set(projects.filter((p) => p.frontmatter.featured).map((p) => p.id));
  if (marked.size > 1) {
    throw new Error(
      `content/projects: ${[...marked].join(', ')} are all marked featured; mark one at most.`,
    );
  }
  for (const project of projects) {
    if (marked.has(project.id) && !project.frontmatter.featured) {
      throw new Error(
        `content/projects/${project.id}/${project.locale}.mdx: featured in another language, not in this one.`,
      );
    }
  }
}

/** The project the home page shows first (0026): the one marked featured, else the newest. */
export function chooseShown<T extends Pick<Checked, 'frontmatter'>>(projects: T[]): T | undefined {
  return projects.find((project) => project.frontmatter.featured) ?? newestFirst(projects)[0];
}

async function loadProject(id: string, locale: Locale): Promise<Project> {
  const compiled = (await import(`../../content/projects/${id}/${locale}.mdx`)) as {
    default: MDXContent;
    frontmatter: unknown;
  };
  const frontmatter = parseProject(`content/projects/${id}/${locale}.mdx`, compiled.frontmatter);
  const image = (
    (await import(`../../content/projects/${id}/cover.png`)) as { default: StaticImageData }
  ).default;
  return {
    id,
    locale,
    frontmatter,
    Content: compiled.default,
    cover: { image, alt: frontmatter.cover.alt },
  };
}

/** Every project in every language, checked; drafts only in the build with drafts (0032). */
async function allProjects(): Promise<Project[]> {
  const all = await Promise.all(
    projectIds().flatMap((id) => locales.map((each) => loadProject(id, each))),
  );
  checkNames('projects', all);
  checkFeatured(all);
  checkDrafts('projects', all);
  return published(all, (project) => project.frontmatter.draft === true);
}

/** The projects of a language, newest first. */
export async function getProjects(locale: Locale): Promise<Project[]> {
  return newestFirst((await allProjects()).filter((project) => project.locale === locale));
}

/** A project by its name in a language, with the older and newer projects beside it. */
export async function getProject(locale: Locale, slug: string) {
  const found = findWithNeighbours(await getProjects(locale), slug);
  return found && { project: found.entry, previous: found.previous, next: found.next };
}

/** The project the home page shows first, in a language. */
export async function featuredProject(locale: Locale): Promise<Project | undefined> {
  return chooseShown(await getProjects(locale));
}

/** The address of every project in every language, keyed by each of its addresses (hreflang, language switch). */
export async function projectAlternates(): Promise<Record<string, Record<Locale, string>>> {
  return pairsOf(await allProjects(), projectPath);
}
