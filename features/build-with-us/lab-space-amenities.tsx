"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";

export type LabSpaceAmenityItem = {
  title: string;
  description: string;
};

type LabSpaceAmenitiesProps = {
  pill: string;
  title: string;
  subtitle: string;
  items: readonly LabSpaceAmenityItem[];
};

export function LabSpaceAmenities({
  pill,
  title,
  subtitle,
  items,
}: LabSpaceAmenitiesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const opts: IntersectionObserverInit = {
      root: null,
      rootMargin: "-42% 0px -42% 0px",
      threshold: 0,
    };

    items.forEach((_, i) => {
      const el = rowRefs.current[i];
      if (!el) return;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) setActiveIndex(i);
      }, opts);
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [items]);

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16 xl:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel className="border-muted-border bg-card">
              {pill}
            </SectionLabel>
            <h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[44px]">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {subtitle}
            </p>
          </div>

          <div className="min-w-0">
            {items.map((item, i) => {
              const isActive = i === activeIndex;
              const isLast = i === items.length - 1;
              return (
                <div
                  key={item.title}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  className="flex gap-5 sm:gap-6"
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors sm:size-11 sm:text-base",
                        isActive
                          ? "bg-brand text-white"
                          : "border border-muted-border bg-card text-muted-foreground",
                      )}
                      aria-current={isActive ? "step" : undefined}
                    >
                      {i + 1}
                    </div>
                    {!isLast ? (
                      <div
                        className={cn(
                          "my-2 min-h-[48px] w-px flex-1 sm:min-h-[56px]",
                          i < activeIndex ? "bg-brand/40" : "bg-muted-border",
                        )}
                      />
                    ) : null}
                  </div>
                  <div
                    className={cn("min-w-0", !isLast ? "pb-10 sm:pb-12" : "")}
                  >
                    <h3
                      className={cn(
                        "text-lg font-bold tracking-[-0.02em] sm:text-xl",
                        isActive ? "text-foreground" : "text-foreground/80",
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 max-w-xl text-sm leading-relaxed sm:text-base",
                        isActive
                          ? "text-muted-foreground"
                          : "text-muted-foreground/85",
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
