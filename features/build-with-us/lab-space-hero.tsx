import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";

type LabSpaceHeroContent = {
  pill: string;
  titleLines: readonly [string, string];
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

export function LabSpaceHero({ content }: { content: LabSpaceHeroContent }) {
  return (
    <section className="border-b border-muted-border pb-16 pt-[calc(84px+3.5rem)] sm:pb-20 sm:pt-[calc(84px+4rem)] lg:pb-28 lg:pt-[calc(84px+5rem)]">
      <Container className="px-0">
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <SectionLabel className="border-muted-border bg-card">
            {content.pill}
          </SectionLabel>
          <h1 className="mt-4 text-[44px] font-bold leading-[1.03] tracking-[-0.04em] text-[#111111] sm:text-[56px] lg:text-[68px]">
            {content.titleLines[0]}
            <br />
            {content.titleLines[1]}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[18px]">
            {content.description}
          </p>
          <div className="mt-8">
            <BrandButton href={content.ctaHref}>{content.ctaLabel}</BrandButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
