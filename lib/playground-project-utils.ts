import type { PlaygroundProject } from "@/types/playground-project";
import { PLAYGROUND_PROJECTS } from "@/constants/playground-projects";

export function getPlaygroundProjectNeighbors(slug: string): {
  prev: PlaygroundProject | null;
  next: PlaygroundProject | null;
} {
  const idx = PLAYGROUND_PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? PLAYGROUND_PROJECTS[idx - 1]! : null,
    next:
      idx < PLAYGROUND_PROJECTS.length - 1
        ? PLAYGROUND_PROJECTS[idx + 1]!
        : null,
  };
}

/** Prefer same `categories`; back-fill from the rest of the catalogue if needed. */
export function getRelatedPlaygroundProjects(
  project: PlaygroundProject,
  limit = 8,
): PlaygroundProject[] {
  const cat = new Set(project.categories);
  const sameCategory = PLAYGROUND_PROJECTS.filter(
    (p) =>
      p.slug !== project.slug &&
      p.categories.some((c) => cat.has(c)),
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const rest = PLAYGROUND_PROJECTS.filter(
    (p) => p.slug !== project.slug && !sameCategory.includes(p),
  );
  return [...sameCategory, ...rest].slice(0, limit);
}
