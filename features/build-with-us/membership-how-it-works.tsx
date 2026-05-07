import { Container } from "@/components/ui/container";
import { ProgramStepsPanel } from "@/components/ui/program-steps-panel";
import { SectionLabel } from "@/components/ui/section-label";
import type { ProgramStepItem } from "@/components/ui/program-steps-panel";

export function MembershipHowItWorks({
  pill,
  title,
  subtitle,
  steps,
}: {
  pill: string;
  title: string;
  subtitle: string;
  steps: readonly ProgramStepItem[];
}) {
  return (
    <section className="border-b border-muted-border bg-background py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-14 xl:gap-20">
          <div className="max-w-sm lg:pt-1">
            <SectionLabel className="border-brand bg-card">{pill}</SectionLabel>
            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[44px]">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {subtitle}
            </p>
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
