import Image from "next/image";
import Link from "next/link";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { ProgramStepsPanel } from "@/components/ui/program-steps-panel";
import { SectionLabel } from "@/components/ui/section-label";
import {
  StepTimeline,
  type StepTimelineItem,
} from "@/components/ui/step-timeline";
import { KidsCodeClubEnrolForm } from "@/features/innovation/kids-code-club-enrol-form";
import { KidsCodeClubParentsFaq } from "@/features/innovation/kids-code-club-parents-faq";
import {
  KIDS_CODE_CLUB_CURRICULUM,
  KIDS_CODE_CLUB_ENROL_PANEL,
  KIDS_CODE_CLUB_HERO,
  KIDS_CODE_CLUB_PARENTS_FAQ,
  KIDS_CODE_CLUB_WHAT_IT_IS,
  KIDS_CODE_CLUB_WHO_ITS_FOR,
} from "@/constants/kids-code-club";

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
    active: false,
  },
  {
    label: "Kids Code Clubs (KCC)",
    href: "/innovation/kids-code-club",
    index: "05",
    active: true,
  },
];

const kidsCodeClubCurriculumSteps = KIDS_CODE_CLUB_CURRICULUM.modules.map(
  (mod) => ({
    title: mod.title,
    description: mod.description,
  }),
);

const kidsCodeClubWhoSteps: StepTimelineItem[] = [
  {
    number: 1,
    title: KIDS_CODE_CLUB_WHO_ITS_FOR.steps[0].title,
    description: KIDS_CODE_CLUB_WHO_ITS_FOR.steps[0].description,
  },
  {
    number: 2,
    title: KIDS_CODE_CLUB_WHO_ITS_FOR.steps[1].title,
    bullets: [...KIDS_CODE_CLUB_WHO_ITS_FOR.steps[1].bullets],
  },
];

export default function KidsCodeClubPage() {
  return (
    <>
      {/* 3 — Hero */}
      <section className="border-b border-muted-border bg-background pb-0 pt-[calc(84px+3.5rem)]">
        <Container className="space-y-24 px-0">
          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
            <SectionLabel className="border-muted-border">
              {KIDS_CODE_CLUB_HERO.label}
            </SectionLabel>
            <h1 className="mt-4 text-[40px] font-bold leading-[1.03] tracking-[-0.04em] text-black sm:text-[56px] lg:text-[68px]">
              {KIDS_CODE_CLUB_HERO.titleLines[0]}
              <br />
              {KIDS_CODE_CLUB_HERO.titleLines[1]}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-black sm:text-[18px] sm:leading-relaxed">
              {KIDS_CODE_CLUB_HERO.description}
            </p>
            <div className="mt-8">
              <BrandButton href={KIDS_CODE_CLUB_HERO.ctaHref}>
                {KIDS_CODE_CLUB_HERO.ctaLabel}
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
      {/* 2 — What it is (bento) */}
      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-[1280px]">
          <div className="flex flex-col gap-4 sm:gap-5">
            <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-2">
              <div className="flex flex-col justify-between rounded-3xl bg-brand p-8 sm:p-10 lg:min-h-[280px] lg:p-12 xl:p-14">
                <div className="space-y-4">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/60 px-3 py-2 sm:px-4">
                    <span className="h-3 w-3 shrink-0 rounded-full bg-white" />
                    <span className="text-[15px] font-medium text-white">
                      {KIDS_CODE_CLUB_WHAT_IT_IS.pill}
                    </span>
                  </div>
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] text-brand-light sm:text-[40px] lg:text-[52px] lg:leading-[1.08]">
                    {KIDS_CODE_CLUB_WHAT_IT_IS.headline}
                  </h2>
                </div>
                <p className="mt-6 max-w-md text-base leading-[1.45] text-white lg:mt-8">
                  {KIDS_CODE_CLUB_WHAT_IT_IS.body}
                </p>
              </div>

              <div className="relative min-h-[220px] overflow-hidden rounded-3xl sm:min-h-[260px] lg:min-h-full">
                <Image
                  src={KIDS_CODE_CLUB_WHAT_IT_IS.images.topLandscapeSrc}
                  alt={KIDS_CODE_CLUB_WHAT_IT_IS.images.topLandscapeAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
              <div className="relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[380px] lg:min-h-[420px]">
                <Image
                  src={KIDS_CODE_CLUB_WHAT_IT_IS.images.bottomLargeSrc}
                  alt={KIDS_CODE_CLUB_WHAT_IT_IS.images.bottomLargeAlt}
                  fill
                  className="object-cover object-[center_30%]"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                />
              </div>

              <div className="flex flex-col justify-between gap-8 rounded-3xl bg-dark p-8 sm:p-10 lg:p-9 xl:p-11">
                <p className="text-5xl font-semibold leading-none tracking-[-0.04em] text-brand sm:text-6xl xl:text-7xl">
                  {KIDS_CODE_CLUB_WHAT_IT_IS.ageRange.value}
                </p>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">
                    {KIDS_CODE_CLUB_WHAT_IT_IS.ageRange.title}
                  </h3>
                  <p className="text-base leading-[1.45] text-[#bababa] sm:text-[17px]">
                    {KIDS_CODE_CLUB_WHAT_IT_IS.ageRange.body}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 rounded-3xl bg-brand-light p-8 sm:p-10 lg:p-9 xl:p-11">
                <p className="text-5xl font-semibold leading-none tracking-[-0.04em] text-brand sm:text-6xl xl:text-7xl">
                  {KIDS_CODE_CLUB_WHAT_IT_IS.experience.value}
                </p>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-dark sm:text-2xl">
                    {KIDS_CODE_CLUB_WHAT_IT_IS.experience.title}
                  </h3>
                  <p className="text-base leading-[1.45] text-[#3d5a80] sm:text-[17px]">
                    {KIDS_CODE_CLUB_WHAT_IT_IS.experience.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 1 — Who it's for */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <Container className="max-w-[1280px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
            <div className="max-w-xl space-y-5 lg:max-w-none">
              <SectionLabel className="border-muted-border bg-white">
                {KIDS_CODE_CLUB_WHO_ITS_FOR.pill}
              </SectionLabel>
              <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-black sm:text-[52px]">
                {KIDS_CODE_CLUB_WHO_ITS_FOR.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {KIDS_CODE_CLUB_WHO_ITS_FOR.body}
              </p>
            </div>

            <div className="lg:pt-1">
              <StepTimeline
                steps={kidsCodeClubWhoSteps}
                activeStepIndex={0}
                activationMode="single"
                brandConnectorFromActive
                muteInactiveContent={false}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 4 — Curriculum */}
      <section className="border-t border-muted-border  py-14 sm:py-16 lg:py-20">
        <Container className="max-w-[1280px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
            <div className="max-w-xl space-y-5 lg:max-w-none">
              <SectionLabel className="border-muted-border bg-white">
                {KIDS_CODE_CLUB_CURRICULUM.pill}
              </SectionLabel>
              <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-black sm:text-[52px]">
                {KIDS_CODE_CLUB_CURRICULUM.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {KIDS_CODE_CLUB_CURRICULUM.body}
              </p>
            </div>

            <ProgramStepsPanel
              items={kidsCodeClubCurriculumSteps}
              autoRotate={false}
            />
          </div>
        </Container>
      </section>

      <KidsCodeClubParentsFaq content={KIDS_CODE_CLUB_PARENTS_FAQ} />

      <section
        id="kids-code-club-enrol"
        className="scroll-mt-[calc(84px+1rem)]  border-t border-muted-border"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative overflow-hidden bg-brand px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-16 xl:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(18, 104, 197, 0.18) 3px, transparent 3px), linear-gradient(90deg, rgba(18, 104, 197, 0.18) 3px, transparent 3px)",
                backgroundSize: "56px 56px",
              }}
            />
            <div className="relative z-10 mx-auto flex max-w-lg flex-col gap-6 lg:mx-0">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/70 bg-white/10 px-3 py-2 sm:px-4">
                <span className="h-3 w-3 shrink-0 rounded-full bg-white" />
                <span className="text-[15px] font-medium text-white">
                  {KIDS_CODE_CLUB_ENROL_PANEL.pill}
                </span>
              </div>
              <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-[48px] xl:text-[52px]">
                {KIDS_CODE_CLUB_ENROL_PANEL.title}
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-white sm:text-xl">
                {KIDS_CODE_CLUB_ENROL_PANEL.description}
              </p>
            </div>
          </div>

          <div className="bg-white px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-16">
            <div className="mx-auto max-w-xl lg:mx-0">
              <KidsCodeClubEnrolForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
