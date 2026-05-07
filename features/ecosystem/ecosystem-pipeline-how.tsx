import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { ProgramStepsPanel } from "@/components/ui/program-steps-panel";
import type { ProgramStepItem } from "@/components/ui/program-steps-panel";
import { SectionLabel } from "@/components/ui/section-label";

export function EcosystemPipelineHow({
  pill,
  title,
  ctaHref,
  ctaLabel,
  steps,
}: {
  pill: string;
  title: string;
  ctaHref: string;
  ctaLabel: string;
  steps: readonly ProgramStepItem[];
}) {
  return (
    <section className="border-b border-muted-border bg-white py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-14 xl:gap-20">
          <div className="flex max-w-sm flex-col gap-6 lg:pt-1">
            <SectionLabel className="border-brand w-fit">{pill}</SectionLabel>
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[44px]">
              {title}
            </h2>
            <BrandButton href={ctaHref}>{ctaLabel}</BrandButton>
          </div>
          <ProgramStepsPanel
            items={[...steps]}
            autoRotate={false}
            syncActiveOnScroll
          />
        </div>
      </Container>
    </section>
  );
}
