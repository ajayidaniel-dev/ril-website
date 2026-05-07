import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { PartnershipStatsBar } from "./partnership-stats-bar";

type PartnershipHeroContent = {
  pill: string;
  titleLines: readonly [string, string];
  description: string;
  primaryCtaHref: string;
  primaryCtaLabel: string;
  secondaryCtaHref: string;
  secondaryCtaLabel: string;
};

export function PartnershipHero({
  content,
}: {
  content: PartnershipHeroContent;
}) {
  return (
    <section className="bg-background pb-10 pt-[calc(84px+3.5rem)] sm:pb-12 sm:pt-[calc(84px+4rem)] lg:pb-14 lg:pt-[calc(84px+5rem)]">
      <Container className="max-w-4xl px-4 text-center sm:px-6">
        <SectionLabel className="border-brand bg-card">
          {content.pill}
        </SectionLabel>
        <h1 className="mt-5 text-[34px] font-bold leading-[1.08] tracking-[-0.04em] text-black sm:text-[46px] lg:text-[52px]">
          {content.titleLines[0]}
          <br />
          {content.titleLines[1]}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground sm:text-lg">
          {content.description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
          <BrandButton href={content.primaryCtaHref}>
            {content.primaryCtaLabel}
          </BrandButton>
          <BrandButton href={content.secondaryCtaHref} variant="surface">
            {content.secondaryCtaLabel}
          </BrandButton>
        </div>
      </Container>
      <PartnershipStatsBar />
    </section>
  );
}
