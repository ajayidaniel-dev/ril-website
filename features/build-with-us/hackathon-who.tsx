import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import {
  StepTimeline,
  type StepTimelineItem,
} from "@/components/ui/step-timeline";

type HackathonWhoStep = {
  number: number;
  title: string;
  description: string;
};

type HackathonWhoProps = {
  pill: string;
  title: string;
  subtitle: string;
  steps: readonly HackathonWhoStep[];
};

export function HackathonWho({
  pill,
  title,
  subtitle,
  steps,
}: HackathonWhoProps) {
  const timelineSteps: StepTimelineItem[] = steps.map((s) => ({
    number: s.number,
    title: s.title,
    description: s.description,
  }));

  return (
    <section className="border-b border-muted-border bg-white py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div className="max-w-xl space-y-5 lg:max-w-none lg:sticky lg:top-28 lg:self-start">
            <SectionLabel className="border-brand bg-white">
              {pill}
            </SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-black sm:text-[52px]">
              {title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {subtitle}
            </p>
          </div>
          <div className="lg:pt-1">
            <StepTimeline
              steps={timelineSteps}
              activeStepIndex={0}
              activationMode="single"
              brandConnectorFromActive
              muteInactiveContent={false}
              syncActiveOnScroll
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
