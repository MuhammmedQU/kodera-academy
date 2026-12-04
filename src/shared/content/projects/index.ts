import { ADVANCED_PROJECTS } from './advancedProjects.js';
import { BEGINNER_PROJECTS } from './beginnerProjects.js';
import { INTERMEDIATE_PROJECTS } from './intermediateProjects.js';
import type { ProjectDefinition, ProjectDifficulty, ProjectLanguage } from './types.js';

export * from './types.js';

export const ALL_PROJECTS: ProjectDefinition[] = [
  ...BEGINNER_PROJECTS,
  ...INTERMEDIATE_PROJECTS,
  ...ADVANCED_PROJECTS,
];

export const PROJECTS_BY_SLUG: Record<string, ProjectDefinition> = Object.fromEntries(
  ALL_PROJECTS.map((project) => [project.slug, project]),
);

export function getProjectBySlug(slug?: string | null): ProjectDefinition | undefined {
  if (!slug) return undefined;
  return PROJECTS_BY_SLUG[slug.trim().toLowerCase()];
}

export function getAllProjectTopics(): string[] {
  const unique = new Set<string>();
  for (const project of ALL_PROJECTS) {
    for (const topic of project.topics) {
      unique.add(topic);
    }
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b, 'az'));
}

export function filterProjects(
  projects: ProjectDefinition[],
  filters: {
    search?: string;
    difficulty?: ProjectDifficulty | 'all';
    language?: ProjectLanguage | 'all';
    topic?: string | 'all';
  },
): ProjectDefinition[] {
  const q = (filters.search ?? '').trim().toLowerCase();
  return projects.filter((p) => {
    if (filters.difficulty && filters.difficulty !== 'all' && p.difficulty !== filters.difficulty) {
      return false;
    }
    if (filters.language && filters.language !== 'all' && p.language !== filters.language) {
      return false;
    }
    if (filters.topic && filters.topic !== 'all' && !p.topics.includes(filters.topic)) {
      return false;
    }
    if (q) {
      const haystack = [p.title, p.shortDescription, ...p.topics, ...p.requiredConcepts]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}
