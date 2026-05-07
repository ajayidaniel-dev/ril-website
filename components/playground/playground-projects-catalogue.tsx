"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { PlaygroundProjectCard } from "@/components/playground/playground-project-card";
import { cn } from "@/lib/utils/cn";
import {
  PLAYGROUND_PROJECT_FILTERS,
  PLAYGROUND_PROJECT_PAGE_SIZE,
  PLAYGROUND_PROJECTS_SECTION,
  type PlaygroundProjectFilterId,
} from "@/constants/playground-projects";
import type { PlaygroundProject } from "@/types/playground-project";

interface PlaygroundProjectsCatalogueProps {
  projects: PlaygroundProject[];
}

function matchesFilter(
  project: PlaygroundProject,
  filterId: PlaygroundProjectFilterId,
): boolean {
  if (filterId === "all") return true;
  return project.categories.includes(filterId);
}

export function PlaygroundProjectsCatalogue({
  projects,
}: PlaygroundProjectsCatalogueProps) {
  const [filterId, setFilterId] =
    useState<PlaygroundProjectFilterId>("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => projects.filter((p) => matchesFilter(p, filterId)),
    [projects, filterId],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PLAYGROUND_PROJECT_PAGE_SIZE),
  );

  const clampedPage = Math.min(Math.max(1, page), totalPages);
  const pageSlice = useMemo(() => {
    const start = (clampedPage - 1) * PLAYGROUND_PROJECT_PAGE_SIZE;
    return filtered.slice(start, start + PLAYGROUND_PROJECT_PAGE_SIZE);
  }, [filtered, clampedPage]);

  function setFilterNext(next: PlaygroundProjectFilterId) {
    setFilterId(next);
    setPage(1);
  }

  function goPrev() {
    setPage((p) => {
      const c = Math.min(Math.max(1, p), totalPages);
      return Math.max(1, c - 1);
    });
  }

  function goNext() {
    setPage((p) => {
      const c = Math.min(Math.max(1, p), totalPages);
      return Math.min(totalPages, c + 1);
    });
  }

  return (
    <section className="border-t border-muted-border bg-background py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">
              Filter
            </span>
            <div className="relative min-w-[200px]">
              <select
                aria-label="Filter projects"
                value={filterId}
                onChange={(e) =>
                  setFilterNext(e.target.value as PlaygroundProjectFilterId)
                }
                className={cn(
                  "h-11 w-full cursor-pointer appearance-none rounded-full border border-muted-border bg-card px-5 pr-10 text-sm font-medium text-foreground shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                )}
              >
                {PLAYGROUND_PROJECT_FILTERS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/45"
              />
            </div>
          </div>
        </div>

        <div className="mb-10 space-y-4 sm:mb-12">
          <SectionLabel className="border-muted-border bg-card">
            {PLAYGROUND_PROJECTS_SECTION.sectionLabel}
          </SectionLabel>
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-foreground sm:text-[52px]">
            {PLAYGROUND_PROJECTS_SECTION.title}
          </h2>
        </div>

        {pageSlice.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-muted-border bg-muted/30 px-6 py-12 text-center text-muted-foreground">
            No projects match this filter yet.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {pageSlice.map((project) => (
                <PlaygroundProjectCard key={project.id} project={project} />
              ))}
            </div>

            {totalPages > 1 ? (
              <nav
                className="mt-12 flex items-center justify-center gap-3 sm:gap-4"
                aria-label="Pagination"
              >
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={clampedPage <= 1}
                  aria-label="Previous page"
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EBEBEB] bg-white text-[#212120] transition-colors",
                    clampedPage <= 1
                      ? "cursor-not-allowed opacity-40"
                      : "hover:bg-[#FAFAFA]",
                  )}
                >
                  <ArrowLeft className="h-5 w-5" strokeWidth={2} />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => {
                    const active = clampedPage === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPage(num)}
                        aria-label={`Page ${num}`}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                          active
                            ? "bg-brand text-white"
                            : "border border-[#EBEBEB] bg-white text-[#BABABA] hover:text-[#212120]",
                        )}
                      >
                        {String(num).padStart(2, "0")}
                      </button>
                    );
                  },
                )}

                <button
                  type="button"
                  onClick={goNext}
                  disabled={clampedPage >= totalPages}
                  aria-label="Next page"
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EBEBEB] bg-white text-[#212120] transition-colors",
                    clampedPage >= totalPages
                      ? "cursor-not-allowed opacity-40"
                      : "hover:bg-[#FAFAFA]",
                  )}
                >
                  <ArrowRight className="h-5 w-5" strokeWidth={2} />
                </button>
              </nav>
            ) : null}
          </>
        )}
      </Container>
    </section>
  );
}
