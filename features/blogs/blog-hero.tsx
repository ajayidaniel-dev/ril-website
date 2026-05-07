import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";

type BlogHeroContent = {
  pill: string;
  titleLines: readonly [string, string];
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

export function BlogHero({ content }: { content: BlogHeroContent }) {
  return (
    <section className="border-b border-muted-border bg-background pb-14 pt-[calc(84px+3rem)] sm:pb-16 sm:pt-[calc(84px+3.5rem)] lg:pb-20 lg:pt-[calc(84px+4rem)]">
      <Container className="max-w-[1280px]">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <SectionLabel className="border-brand ">{content.pill}</SectionLabel>
          <h1 className="mt-5 text-[40px] font-bold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[52px] lg:text-[56px]">
            {content.titleLines[0]}
            <br />
            {content.titleLines[1]}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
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
