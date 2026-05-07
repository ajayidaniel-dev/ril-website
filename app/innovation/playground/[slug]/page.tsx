import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlaygroundProjectDetail } from "@/components/playground/playground-project-detail";
import {
  getPlaygroundProjectBySlug,
  PLAYGROUND_PROJECTS,
} from "@/constants/playground-projects";
import {
  getPlaygroundProjectNeighbors,
  getRelatedPlaygroundProjects,
} from "@/lib/playground-project-utils";

function metaDescription(text: string, max = 160): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trim()}…`;
}

export function generateStaticParams() {
  return PLAYGROUND_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPlaygroundProjectBySlug(slug);
  if (!project) {
    return { title: "Project" };
  }
  const desc =
    project.overview.trim().length > 0
      ? metaDescription(project.overview)
      : metaDescription(project.description);
  return {
    title: `${project.title} · Playground`,
    description: desc,
  };
}

export default async function PlaygroundProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPlaygroundProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { prev, next } = getPlaygroundProjectNeighbors(slug);
  const related = getRelatedPlaygroundProjects(project, 8);

  return (
    <PlaygroundProjectDetail
      project={project}
      prev={prev}
      next={next}
      related={related}
    />
  );
}
