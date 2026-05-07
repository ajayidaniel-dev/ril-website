import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import { ProgramStepsPanel } from "@/components/ui/program-steps-panel";

export type HackathonStructureStep = {
  title: string;
  description: string;
};

type HackathonStructureProps = {
  pill: string;
  title: string;
  steps: readonly HackathonStructureStep[];
};

export function HackathonStructure({
  pill,
  title,
  steps,
}: HackathonStructureProps) {
  return (
    <section className="border-b border-muted-border bg-background py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-14 xl:gap-20">
          <div className="max-w-sm lg:pt-1">
            <SectionLabel className="border-brand bg-card">{pill}</SectionLabel>
            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[44px]">
              {title}
            </h2>
          </div>
          <ProgramStepsPanel
            items={steps.map((step) => ({
              title: step.title,
              description: step.description,
            }))}
            autoRotate={false}
            syncActiveOnScroll
          />
        </div>
      </Container>
    </section>
  );
}
