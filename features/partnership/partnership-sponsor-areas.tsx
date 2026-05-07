import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import {
  StepTimeline,
  type StepTimelineItem,
} from "@/components/ui/step-timeline";

type Step = { number: number; title: string; description: string };

export function PartnershipSponsorAreas({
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
  steps: readonly Step[];
}) {
  const timelineSteps: StepTimelineItem[] = steps.map((s) => ({
    number: s.number,
    title: s.title,
    description: s.description,
  }));

  const external = /^https?:\/\//.test(ctaHref);

  return (
    <section className="border-b border-muted-border bg-white py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div className="max-w-lg space-y-6 lg:max-w-none lg:pt-1">
            <SectionLabel className="border-muted-border bg-card">
              {pill}
            </SectionLabel>
            <h2 className="text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-black sm:text-[44px] lg:text-[48px]">
              {title}
            </h2>
            <BrandButton
              href={ctaHref}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {ctaLabel}
            </BrandButton>
          </div>
          <div className="lg:pt-1">
            <StepTimeline
              steps={timelineSteps}
              activeStepIndex={0}
              activationMode="single"
              brandConnectorFromActive
              muteInactiveContent
              syncActiveOnScroll
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
