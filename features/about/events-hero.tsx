import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { EVENTS_HERO } from "@/constants/events";

export function EventsHero() {
  return (
    <section className=" bg-background pt-[calc(84px+3.5rem)] pb-10 sm:pb-12 sm:pt-[calc(84px+4rem)] lg:pt-[calc(84px+5rem)]">
      <Container className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <SectionLabel className="border-brand">{EVENTS_HERO.pill}</SectionLabel>
        <h1 className="mt-5 text-[40px] font-bold leading-[1.06] tracking-[-0.04em] text-black sm:text-[56px] lg:text-[64px]">
          {EVENTS_HERO.titleLine1}
          <br />
          {EVENTS_HERO.titleLine2}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {EVENTS_HERO.description}
        </p>
        <div className="mt-8 flex justify-center">
          <BrandButton href={EVENTS_HERO.ctaHref}>
            {EVENTS_HERO.ctaLabel}
          </BrandButton>
        </div>
      </Container>
    </section>
  );
}
