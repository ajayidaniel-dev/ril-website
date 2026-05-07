export type PlaygroundProjectCategory =
  | "education"
  | "ai"
  | "design"
  | "ml"
  | "open-source"
  | "productivity"
  | "gaming"
  | "health"
  | "widget"
  | "drop"
  | "component";

export interface PlaygroundProjectContributor {
  name: string;
  role: string;
}

/** Hero line: `prefix` in black, `accent` in brand blue (optional per project). */
export interface PlaygroundProjectHeroHeading {
  prefix: string;
  accent: string;
}

export interface PlaygroundProject {
  id: string;
  slug: string;
  title: string;
  /** Short copy for listing cards */
  description: string;
  tags: string[];
  categories: PlaygroundProjectCategory[];
  /** Sidebar category label, e.g. "AI" */
  categoryLabel: string;
  /** Shown in sidebar, e.g. "November 2024" — use "—" until you add real dates */
  date: string;
  /** Long-form body for the detail page */
  overview: string;
  /** Screenshots / gallery — empty until you add paths from Figma */
  images: string[];
  contributors: PlaygroundProjectContributor[];
  /** Live demo / deployment URL — powers “Open Demo” on the detail sidebar. */
  demoUrl?: string;
  heroHeading?: PlaygroundProjectHeroHeading;
}

/** Input shape before defaults are applied in `constants/playground-projects`. */
export type PlaygroundProjectSeed = Pick<
  PlaygroundProject,
  "id" | "slug" | "title" | "description" | "tags" | "categories"
> & {
  categoryLabel?: string;
  date?: string;
  overview?: string;
  images?: string[];
  contributors?: PlaygroundProjectContributor[];
  demoUrl?: string;
  heroHeading?: PlaygroundProjectHeroHeading;
};
