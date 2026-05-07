/**
 * Workshops — design reference (Figma):
 * https://www.figma.com/design/N6Cetrjg5wPGociNXlBSer/RIL-Website-Redesign?node-id=307-2976
 */
import Image from "next/image";
import Link from "next/link";
import { Rocket } from "lucide-react";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { ProgramStepsPanel } from "@/components/ui/program-steps-panel";
import { SectionLabel } from "@/components/ui/section-label";
import { WorkshopEventsCatalogue } from "@/components/workshop/workshop-events-catalogue";
import {
  WORKSHOP_EVENTS_CATALOG,
  WORKSHOPS_EVENTS_CATALOG_HEADER,
  WORKSHOPS_HERO,
  WORKSHOPS_PROGRAM_STEPS,
  WORKSHOPS_WHAT_IT_IS,
} from "@/constants/workshops";

const innovationTabs = [
  {
    label: "AI Programs",
    href: "/innovation/ai-lab",
    index: "01",
    active: false,
  },
  {
    label: "Robotics",
    href: "/innovation/robotics",
    index: "02",
    active: false,
  },
  {
    label: "Demo Days",
    href: "/innovation/demo-days",
    index: "03",
    active: false,
  },
  {
    label: "Workshops",
    href: "/innovation/workshops",
    index: "04",
    active: true,
  },
  {
    label: "Kids Code Clubs (KCC)",
    href: "/innovation/kids-code-club",
    index: "05",
    active: false,
  },
];

export default function WorkshopsPage() {
  return (
    <>
      <section className="border-b border-muted-border bg-background pb-0 pt-[calc(84px+3.5rem)]">
        <Container className="space-y-24 px-0">
          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
            <SectionLabel>{WORKSHOPS_HERO.label}</SectionLabel>
            <h1 className="mt-4 text-[40px] font-bold leading-[1.03] tracking-[-0.04em] text-black sm:text-[56px] lg:text-[68px]">
              {WORKSHOPS_HERO.titleLines[0]}
              <br />
              {WORKSHOPS_HERO.titleLines[1]}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-black sm:text-[18px] sm:leading-relaxed">
              {WORKSHOPS_HERO.description}
            </p>
            <div className="mt-8">
              <BrandButton href={WORKSHOPS_HERO.ctaHref}>
                {WORKSHOPS_HERO.ctaLabel}
              </BrandButton>
            </div>
          </div>
        </Container>
        <div className="mt-16 border-t border-b border-muted-border bg-white sm:mt-20">
          <div className="mx-auto grid max-w-[1220px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {innovationTabs.map((tab) => (
              <Link
                key={tab.label}
                href={tab.href}
                className={`border-b border-r border-muted-border px-4 py-4 transition-colors last:border-r-0 sm:px-6 sm:py-3 lg:border-b-0 ${
                  tab.active
                    ? "bg-[#212120] text-white"
                    : "bg-white text-foreground hover:bg-muted/40"
                }`}
              >
                <p
                  className={`text-xs font-medium leading-none sm:text-sm ${
                    tab.active ? "text-white" : "text-black"
                  }`}
                >
                  {tab.index}
                  <span className="ml-1 text-brand">•</span>
                  {tab.active ? (
                    <span className="ml-1 text-[10px] font-medium uppercase text-white sm:text-[12px]">
                      Current
                    </span>
                  ) : null}
                </p>
                <p className="mt-2 text-lg font-bold sm:text-[22px]">
                  {tab.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-[1280px]">
          <div className="flex flex-col gap-4 sm:gap-5">
            <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-2">
              <div className="flex flex-col justify-between rounded-3xl bg-brand p-8 sm:p-10 lg:min-h-[280px] lg:p-12 xl:p-14">
                <div className="space-y-4">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/60 px-3 py-2 sm:px-4">
                    <span className="h-3 w-3 shrink-0 rounded-full bg-white" />
                    <span className="text-[15px] font-medium text-white">
                      {WORKSHOPS_WHAT_IT_IS.pill}
                    </span>
                  </div>
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] text-brand-light sm:text-[40px] lg:text-[52px] lg:leading-[1.08]">
                    {WORKSHOPS_WHAT_IT_IS.headline}
                  </h2>
                </div>
                <p className="mt-6 max-w-md text-base leading-[1.45] text-white lg:mt-8">
                  {WORKSHOPS_WHAT_IT_IS.body}
                </p>
              </div>

              <div className="relative min-h-[220px] overflow-hidden rounded-3xl sm:min-h-[260px] lg:min-h-full">
                <Image
                  src={WORKSHOPS_WHAT_IT_IS.images.topLandscapeSrc}
                  alt={WORKSHOPS_WHAT_IT_IS.images.topLandscapeAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
              <div className="relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[380px] lg:min-h-[420px]">
                <Image
                  src={WORKSHOPS_WHAT_IT_IS.images.bottomLargeSrc}
                  alt={WORKSHOPS_WHAT_IT_IS.images.bottomLargeAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                />
              </div>

              <div className="flex flex-col justify-between gap-8 rounded-3xl bg-dark p-8 sm:p-10 lg:p-9 xl:p-11">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#2c2c2b]">
                  <Rocket
                    className="h-6 w-6 text-brand"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-[26px] xl:text-[28px]">
                    {WORKSHOPS_WHAT_IT_IS.collaborative.title}
                  </h3>
                  <p className="text-base leading-[1.45] text-[#bababa]">
                    {WORKSHOPS_WHAT_IT_IS.collaborative.body}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 rounded-3xl bg-brand-light p-8 sm:p-10 lg:p-9 xl:p-11">
                <p className="text-5xl font-semibold leading-none tracking-[-0.04em] text-brand sm:text-6xl xl:text-7xl">
                  {WORKSHOPS_WHAT_IT_IS.stats.value}
                </p>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-brand sm:text-2xl">
                    {WORKSHOPS_WHAT_IT_IS.stats.title}
                  </h3>
                  <p className="text-base leading-[1.45] text-[#3d5a80] sm:text-[17px]">
                    {WORKSHOPS_WHAT_IT_IS.stats.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <WorkshopEventsCatalogue
        events={WORKSHOP_EVENTS_CATALOG}
        sectionLabel={WORKSHOPS_EVENTS_CATALOG_HEADER.sectionLabel}
        title={WORKSHOPS_EVENTS_CATALOG_HEADER.title}
        emptyMessage={WORKSHOPS_EVENTS_CATALOG_HEADER.emptyMessage}
        pageSize={3}
      />

      <section className="py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <div className="max-w-md space-y-4 lg:max-w-none">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[52px]">
              What you&apos;ll do
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              A predictable rhythm: orient, build, checkpoint, and ship
              something concrete before you walk out.
            </p>
          </div>

          <ProgramStepsPanel
            items={WORKSHOPS_PROGRAM_STEPS}
            intervalMs={4500}
          />
        </Container>
      </section>

      <section
        id="workshops-cta"
        className="scroll-mt-[calc(84px+1rem)] border-t border-muted-border"
      >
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
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center justify-center gap-6 text-center sm:gap-8">
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-[48px] xl:text-[52px]">
              Be part
              <br />
              of the next workshop
            </h2>
            <p className="max-w-2xl text-base font-normal leading-relaxed text-white sm:text-lg">
              Discover upcoming and past workshops, and join sessions built to
              help you learn, build, and grow.
            </p>
            <div className="mt-1">
              <BrandButton variant="white" href="#workshop-events">
                Explore Events
              </BrandButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
