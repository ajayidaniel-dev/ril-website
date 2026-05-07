import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import type { PartnershipFutureCard } from "@/constants/partnership";

export function PartnershipFuturePlans({
  pill,
  title,
  subtitle,
  cards,
}: {
  pill: string;
  title: string;
  subtitle: string;
  cards: readonly PartnershipFutureCard[];
}) {
  return (
    <section className="border-b border-muted-border bg-white py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-xl space-y-4">
            <SectionLabel className="border-muted-border bg-card">
              {pill}
            </SectionLabel>
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-black sm:text-4xl lg:text-[44px]">
              {title}
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:max-w-md lg:pb-1 lg:text-lg">
            {subtitle}
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-6 lg:gap-8">
          {cards.map((card) => (
            <div
              key={card.indexLabel}
              className="flex flex-col overflow-hidden  rounded-3xl border border-muted-border md:flex-row lg:items-start"
            >
              <div className="flex flex-1 flex-row flex-wrap  items-center gap-6 bg-white px-8 py-8 sm:px-10 sm:py-10">
                <span className="text-5xl font-bold tracking-[-0.04em] text-brand sm:text-6xl lg:text-[92px]">
                  {card.stat}
                </span>
                <span className="max-w-[150px] text-base  leading-snug text-[#212120] sm:text-lg">
                  {card.statLabel}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 bg-brand-surface/80 px-8 py-8 sm:px-10 sm:py-10">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  {card.indexLabel}
                </p>
                <h3 className="text-xl font-semibold text-black sm:text-[24px] lg:text-[32px]">
                  {card.heading}
                </h3>
                <p className="text-base leading-relaxed text-foreground sm:text-[16px]">
                  {card.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-2 pt-1">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-brand  px-3 py-1.5 text-center text-sm font-medium text-[#4d4d4d]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
