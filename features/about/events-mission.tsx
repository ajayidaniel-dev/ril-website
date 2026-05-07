import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { EVENTS_MISSION } from "@/constants/events";

export function EventsMission() {
  return (
    <section className=" bg-background py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 lg:items-start">
          <div className="lg:col-span-4">
            <SectionLabel className="border-muted-border bg-card">
              {EVENTS_MISSION.pill}
            </SectionLabel>
            <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[44px]">
              {EVENTS_MISSION.title}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <div className="flex gap-4 sm:gap-5">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand text-lg font-bold text-white shadow-sm sm:h-14 sm:w-14 sm:text-xl"
                aria-hidden
              >
                {EVENTS_MISSION.pointNumber}
              </div>
              <div className="min-w-0 pt-0.5">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-foreground sm:text-2xl">
                  {EVENTS_MISSION.pointTitle}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {EVENTS_MISSION.body}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
