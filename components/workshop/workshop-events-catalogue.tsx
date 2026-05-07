"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import type {
  WorkshopEvent,
  WorkshopEventStatus,
} from "@/types/workshop-event";
import { WorkshopEventListingCard } from "@/components/workshop/workshop-event-listing-card";
import { cn } from "@/lib/utils/cn";

type EventsFilter = "all" | WorkshopEventStatus;

interface WorkshopEventsCatalogueProps {
  events: WorkshopEvent[];
  sectionLabel: string;
  title: string;
  emptyMessage: string;
  /** Cards per page — match design default 3 */
  pageSize?: number;
  /** DOM id for scroll targets (e.g. hero CTA). Default: `workshop-events`. */
  sectionId?: string;
}

const FILTERS: { id: EventsFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
];

export function WorkshopEventsCatalogue({
  events,
  sectionLabel,
  title,
  emptyMessage,
  pageSize = 3,
  sectionId = "workshop-events",
}: WorkshopEventsCatalogueProps) {
  const [filter, setFilter] = useState<EventsFilter>("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (filter === "all") {
      return events;
    }
    return events.filter((e) => e.status === filter);
  }, [events, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const clampedPage = Math.min(Math.max(1, page), totalPages);

  const pageSlice = useMemo(() => {
    const start = (clampedPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, clampedPage, pageSize]);

  function setFilterNext(next: EventsFilter) {
    setFilter(next);
    setPage(1);
  }

  function goPrev() {
    setPage((p) => Math.max(1, Math.min(p, totalPages) - 1));
  }

  function goNext() {
    setPage((p) => Math.min(totalPages, Math.min(p, totalPages) + 1));
  }

  return (
    <section
      id={sectionId}
      className="scroll-mt-[calc(84px+1rem)] border-t border-muted-border bg-white py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-3xl space-y-4">
            <SectionLabel>{sectionLabel}</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-foreground sm:text-[52px]">
              {title}
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter events"
          >
            {FILTERS.map(({ id, label }) => {
              const active = filter === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilterNext(id)}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#212120] text-white"
                      : "bg-[#efefef] text-[#212120] hover:bg-[#e5e5e5]",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-muted-border bg-muted/30 px-6 py-12 text-center text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {pageSlice.map((event) => (
                <WorkshopEventListingCard key={event.id} event={event} />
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
