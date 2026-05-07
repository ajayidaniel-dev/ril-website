import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { EcosystemStatsBar } from "./ecosystem-stats-bar";

type EcosystemHeroContent = {
  pill: string;
  title: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

export function EcosystemHero({ content }: { content: EcosystemHeroContent }) {
  return (
    <section className="border-b border-muted-border bg-white pb-10 pt-[calc(84px+3.5rem)] sm:pb-12 sm:pt-[calc(84px+4rem)] lg:pb-14 lg:pt-[calc(84px+5rem)]">
      <Container className="max-w-4xl px-4 text-center sm:px-6">
        <SectionLabel className="border-brand bg-card">
          {content.pill}
        </SectionLabel>
        <h1 className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.04em] text-black sm:text-[48px] lg:text-[56px]">
          {content.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {content.description}
        </p>
        <div className="mt-8 flex justify-center">
          <BrandButton href={content.ctaHref}>{content.ctaLabel}</BrandButton>
        </div>
      </Container>
      <EcosystemStatsBar />
    </section>
  );
}
