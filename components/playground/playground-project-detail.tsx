import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { PlaygroundProjectCard } from "@/components/playground/playground-project-card";
import type { PlaygroundProject } from "@/types/playground-project";

function ProjectDetailHero({ project }: { project: PlaygroundProject }) {
  return (
    <section className="border-b border-muted-border bg-white pb-12 pt-[calc(84px+3rem)] sm:pb-14 sm:pt-[calc(84px+3.5rem)] lg:pb-16 lg:pt-[calc(84px+4rem)]">
      <Container className="max-w-[1280px]">
        <SectionLabel className="border-muted-border bg-card">
          Projects
        </SectionLabel>
        <h1 className="mt-5 text-[44px] font-bold leading-[1.05] tracking-[-0.04em] sm:text-[56px] lg:text-[64px]">
          {project.heroHeading ? (
            <>
              <span className="text-[#111111]">
                {project.heroHeading.prefix}
              </span>{" "}
              <span className="text-brand">{project.heroHeading.accent}</span>
            </>
          ) : (
            <span className="text-[#111111]">{project.title}</span>
          )}
        </h1>
      </Container>
    </section>
  );
}

function PrevNextNav({
  prev,
  next,
}: {
  prev: PlaygroundProject | null;
  next: PlaygroundProject | null;
}) {
  return (
    <nav
      className="mb-10 flex flex-wrap justify-end gap-3"
      aria-label="Adjacent projects"
    >
      {prev ? (
        <Link
          href={`/innovation/playground/${prev.slug}`}
          className="inline-flex items-center rounded-full border border-muted-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted/60"
        >
          ← Prev. Project
        </Link>
      ) : (
        <span
          className="inline-flex cursor-not-allowed items-center rounded-full border border-muted-border bg-muted/40 px-5 py-2.5 text-sm font-semibold text-muted-foreground"
          aria-disabled
        >
          ← Prev. Project
        </span>
      )}
      {next ? (
        <Link
          href={`/innovation/playground/${next.slug}`}
          className="inline-flex items-center rounded-full border border-[#212120] bg-[#212120] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#333]"
        >
          Next Project →
        </Link>
      ) : (
        <span
          className="inline-flex cursor-not-allowed items-center rounded-full border border-muted-border bg-muted/40 px-5 py-2.5 text-sm font-semibold text-muted-foreground"
          aria-disabled
        >
          Next Project →
        </span>
      )}
    </nav>
  );
}

function DetailSidebar({ project }: { project: PlaygroundProject }) {
  const demo = project.demoUrl?.trim();

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="flex flex-col gap-8 rounded-3xl bg-[#E8F2FC] border border-[#B7D6F7] p-8 sm:p-9">
        <div>
          <div className="flex size-12 items-center justify-center rounded-xl bg-brand text-xl font-semibold text-white">
            <span aria-hidden>⌘</span>
          </div>
          <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-foreground">
            {project.title}
          </h2>
          <p className="mt-2 text-base text-muted-foreground">{project.date}</p>
        </div>

        <div className="border-t border-[#B7D6F7] pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Category
          </p>
          <p className="mt-2 text-lg font-semibold text-foreground">
            {project.categoryLabel}
          </p>
        </div>

        <div className="border-t border-[#B7D6F7] pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Links
          </p>
          {demo ? (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Open Demo
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              Demo link — add <code className="text-xs">demoUrl</code> in
              constants when ready.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}

function ImageGallery({ images, title }: { images: string[]; title: string }) {
  if (images.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-muted-border bg-muted/20 px-6 py-16 text-center text-muted-foreground">
        No gallery images yet — add paths to <code>images[]</code> for this
        project.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {images.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className="rounded-3xl  px-6 py-10 sm:px-10 sm:py-6"
        >
          <div className="relative mx-auto aspect-16/10 w-full max-w-4xl overflow-hidden ">
            <Image
              src={src}
              alt={`${title} screenshot ${i + 1}`}
              fill
              className="object-contain object-center"
              sizes="(min-width: 1024px) 896px, 100vw"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function RelatedProjectsStrip({ projects }: { projects: PlaygroundProject[] }) {
  if (projects.length === 0) return null;

  return (
    <section className="border-t border-muted-border bg-background py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
            More from the Playground
          </h2>
          <BrandButton href="/innovation/playground" variant="solid">
            All Projects
          </BrandButton>
        </div>
        <div className="-mx-4 flex gap-6 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:gap-8 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-muted-border">
          {projects.slice(0, 3).map((p) => (
            <div
              key={p.slug}
              className="w-[min(100%,320px)] shrink-0 snap-start sm:w-[340px]"
            >
              <PlaygroundProjectCard project={p} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PlaygroundProjectDetail({
  project,
  prev,
  next,
  related,
}: {
  project: PlaygroundProject;
  prev: PlaygroundProject | null;
  next: PlaygroundProject | null;
  related: PlaygroundProject[];
}) {
  return (
    <>
      <ProjectDetailHero project={project} />

      <div className="bg-background">
      <Container className="max-w-[1280px] pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24">
        <PrevNextNav prev={prev} next={next} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <DetailSidebar project={project} />

          <div className="min-w-0 space-y-12 lg:space-y-14">
            <section>
              <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                Project Overview
              </h3>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
                {project.overview}
              </p>
            </section>

            <section aria-label="Project gallery">
              <ImageGallery images={project.images} title={project.title} />
            </section>

            <section className="border-t border-muted-border pt-12">
              <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                Key Contributors
              </h3>
              {project.contributors.length === 0 ? (
                <p className="mt-4 text-muted-foreground">
                  Add contributors in constants —{" "}
                  <code className="text-xs">
                    contributors: {"[{ name, role }]"}
                  </code>
                </p>
              ) : (
                <ul className="mt-6 space-y-6">
                  {project.contributors.map((c) => (
                    <li key={`${c.name}-${c.role}`}>
                      <p className="font-bold text-foreground">{c.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                        {c.role}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <Link
              href="/innovation/playground"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
            >
              ← Back to Playground
            </Link>
          </div>
        </div>
      </Container>

      <RelatedProjectsStrip projects={related} />
      </div>
    </>
  );
}
