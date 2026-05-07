"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import type {
  PartnershipStoryBlock,
  PartnershipStoryYear,
} from "@/constants/partnership";
import Image from "next/image";
import { Fragment, useMemo, useState } from "react";

function StoryBlock({ block }: { block: PartnershipStoryBlock }) {
  return (
    <article className="space-y-3">
      <div className="flex items-start gap-3">
        <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-md border border-[#EBEBEB] bg-white text-xs font-semibold text-muted-foreground">
          {block.num}
        </span>
        <h3 className="text-lg font-semibold leading-snug text-black sm:text-[20px] lg:text-[24px]">
          {block.title}
        </h3>
      </div>
      <p className="pl-11 text-base leading-relaxed text-black sm:pl-11">
        {block.body}
      </p>
    </article>
  );
}

export function PartnershipOurStory({
  header,
  years,
}: {
  header: { pill: string; title: string; subtitle: string };
  years: readonly PartnershipStoryYear[];
}) {
  const yearList = useMemo(() => years.map((y) => y.year), [years]);
  const [activeYear, setActiveYear] = useState(years[0]?.year ?? 2019);
  const active = years.find((y) => y.year === activeYear) ?? years[0];
  const activeIndex = Math.max(0, yearList.indexOf(activeYear));

  if (!active) return null;

  return (
    <section className="border-b border-muted-border bg-background py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-xl space-y-4">
            <SectionLabel className="border-brand bg-card">
              {header.pill}
            </SectionLabel>
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-black sm:text-4xl lg:text-[44px]">
              {header.title}
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:max-w-md lg:pb-1 lg:text-lg">
            {header.subtitle}
          </p>
        </div>

        <div className="mt-10  bg-background pb-8 pt-2 sm:rounded-2xl sm:px-4 sm:py-6">
          <div className="-mx-1 overflow-x-auto overflow-y-visible px-1 pb-1 sm:mx-0 sm:overflow-visible sm:px-0">
            <div
              className="flex w-max items-center sm:w-full sm:justify-between"
              role="tablist"
              aria-label="Story by year"
            >
              {yearList.map((y, i) => {
                const isSelected = y === activeYear;
                const isFilled = i <= activeIndex;
                return (
                  <Fragment key={y}>
                    {i > 0 ? (
                      <div
                        aria-hidden
                        className={cn(
                          "h-[3px] min-w-[8px] flex-1 self-center rounded-full sm:min-w-[16px]",
                          activeIndex >= i ? "bg-brand" : "bg-[#d9d9d9]",
                        )}
                      />
                    ) : null}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-current={isSelected ? "step" : undefined}
                      onClick={() => setActiveYear(y)}
                      className={cn(
                        "shrink-0 text-sm font-bold tracking-[-0.02em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                        isFilled
                          ? "rounded-full bg-brand px-3.5 py-2 text-white shadow-sm hover:bg-brand-hover sm:px-4 sm:py-2.5"
                          : "rounded-full px-2 py-2 text-[#6b6b6b] hover:text-foreground sm:px-3",
                      )}
                    >
                      {y}
                    </button>
                  </Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
      <div className="mt-12 rounded-3xl border-2 border-muted-border max-w-[1580px] mx-auto bg-background p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {active.images.map((src) => (
            <div key={src} className="relative aspect-4/3 overflow-hidden ">
              <Image
                src={src}
                alt=""
                fill
                className="object-contain object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-10">
            {active.leftColumn.map((block) => (
              <StoryBlock key={block.num} block={block} />
            ))}
          </div>
          <div className="flex flex-col gap-10">
            {active.rightColumn.map((block) => (
              <StoryBlock key={block.num} block={block} />
            ))}
            {active.showCommunityCta ? (
              <div className="pt-2">
                <BrandButton href="/build-with-us/membership">
                  Join the Community
                </BrandButton>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
