import type { Metadata } from "next";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { PlaygroundContributorsSection } from "@/components/playground/playground-contributors-section";
import { PlaygroundProjectsCatalogue } from "@/components/playground/playground-projects-catalogue";
import { PLAYGROUND_PROJECTS } from "@/constants/playground-projects";
import { PLAYGROUND_HERO } from "@/constants/playground";

export const metadata: Metadata = {
  title: "Playground",
};

export default function PlaygroundPage() {
  return (
    <>
      <section className="border-b border-muted-border bg-background pb-16 pt-[calc(84px+3.5rem)] sm:pb-20 sm:pt-[calc(84px+4rem)] lg:pb-28 lg:pt-[calc(84px+5rem)]">
        <Container className="px-0">
          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
            <SectionLabel className="border-muted-border bg-card">
              {PLAYGROUND_HERO.label}
            </SectionLabel>
            <h1 className="mt-4 text-[40px] font-bold leading-[1.03] tracking-[-0.04em] text-[#111111] sm:text-[56px] lg:text-[68px]">
              {PLAYGROUND_HERO.titleLines[0]}
              <br />
              {PLAYGROUND_HERO.titleLines[1]}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[18px]">
              {PLAYGROUND_HERO.description}
            </p>
            <div className="mt-8">
              <BrandButton href={PLAYGROUND_HERO.ctaHref}>
                {PLAYGROUND_HERO.ctaLabel}
              </BrandButton>
            </div>
          </div>
        </Container>
      </section>

      <PlaygroundProjectsCatalogue projects={PLAYGROUND_PROJECTS} />

      <PlaygroundContributorsSection />
      <section id="workshops-cta" className="scroll-mt-[calc(84px+1rem)]">
        <div className="relative overflow-hidden bg-brand px-6 py-16 sm:py-20 lg:py-24 xl:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(18, 104, 197, 0.18) 3px, transparent 3px), linear-gradient(90deg, rgba(18, 104, 197, 0.18) 3px, transparent 3px ) ",
              backgroundSize: "56px 56px",
            }}
          />
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center justify-center gap-6 text-center sm:gap-4">
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-[#B7D6F7] sm:text-[48px] xl:text-[52px]">
              Ship your
              <br />
              project to the Playground.
            </h2>
            <p className="max-w-2xl text-base font-normal leading-relaxed text-white sm:text-lg">
              Come build something real and ship it to the world.
            </p>
            <div className="mt-1">
              <BrandButton variant="white" href="/innovation/workshops">
                Join the Lab
              </BrandButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
