import Image from "next/image";
import Link from "next/link";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { ProgramStepsPanel } from "@/components/ui/program-steps-panel";
import { SectionLabel } from "@/components/ui/section-label";
import { DemoDaysRegisterForm } from "@/features/innovation/demo-days-register-form";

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
    active: true,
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
    active: false,
  },
];

const practiceItems = [
  {
    title: "Participants presentation",
    description:
      "Each team or individual presents their project to the community and invited mentors. What you built and what problem it solves.",
  },
  {
    title: "Structured feedback sessions",
    description:
      "Mentors and community members give direct, structured feedback. Specific and actionable input on the work and the thinking behind it.",
  },
  {
    title: "Community Q&A",
    description:
      "Open questions from the floor. Real curiosity from people who are themselves building things, which comes with solid feedbacks.",
  },
  {
    title: "Recognition for progress",
    description:
      "We recognize outstanding experimentation, bold attempts, and significant progress. Showing up and shipping something is worth being recognized.",
  },
  {
    title: "Pipeline consideration",
    description:
      "Solid projects are considered for the RIL Innovation Pipeline, connecting them to mentors, partners, and resources that can take them further.",
  },
];

export default function DemoDaysPage() {
  return (
    <>
      <section className="border-b border-muted-border bg-background pb-0 pt-[calc(84px+3.5rem)]">
        <Container className="space-y-24 px-0">
          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
            <SectionLabel>Demo Days</SectionLabel>
            <h1 className="mt-4 max-w-[22ch] text-[40px] font-bold leading-[1.03] tracking-[-0.04em] text-black sm:max-w-none sm:text-[56px] lg:text-[68px]">
              Ideas don&apos;t grow
              <br />
              in private.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-black sm:text-[18px] sm:leading-relaxed">
              Participants present their work live, in front of real people,
              with real feedback. No hiding behind a slide deck.
            </p>
            <div className="mt-8">
              <BrandButton href="#demo-days-register">Register Now</BrandButton>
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
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-3xl bg-brand p-8 sm:p-10 lg:min-h-[280px] lg:p-12 xl:p-14">
              <div className="space-y-4">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/60 px-3 py-2 sm:px-4">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-white" />
                  <span className="text-[15px] font-medium text-white">
                    What it is
                  </span>
                </div>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-brand-light sm:text-[40px] lg:text-[52px] lg:leading-[1.08]">
                  Public Pressure
                </h2>
              </div>
              <p className="mt-6 max-w-md text-base leading-[1.45] text-white lg:mt-8">
                Not pitch competitions. They&apos;re accountability events. The
                goal is clarity: can you explain what you built, why you built
                it, and what you learned?
              </p>
            </div>

            <div className="relative aspect-632/306 min-h-[200px] overflow-hidden rounded-3xl sm:min-h-[240px]">
              <Image
                src="/assets/images/programs/demo-days.jpg"
                alt="Team presenting at Demo Days"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[360px] lg:row-start-2 lg:min-h-[420px] xl:min-h-[480px]">
              <Image
                src="/assets/images/innovation/girltalk.png"
                alt="Presenter on stage at an event"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:row-start-2">
              <div className="flex min-h-[280px] flex-col justify-between rounded-3xl bg-dark p-8 sm:min-h-[300px] sm:p-10 lg:min-h-0 lg:p-9 xl:p-11">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-light px-3 py-2 sm:px-4">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-brand" />
                  <span className="text-[15px] font-medium text-white">
                    Layer 01
                  </span>
                </div>
                <div className="mt-8 space-y-4 lg:mt-auto">
                  <h3 className="text-2xl font-semibold mt-6 tracking-[-0.04em] text-white sm:text-[28px] xl:text-[32px]">
                    Real
                    <br />
                    Feedbacks
                  </h3>
                  <div className="space-y-3 text-base leading-[1.45] text-[#bababa]">
                    <p>
                      Present live, unscripted, and in front of real people.
                    </p>
                    <p>
                      The format is simple: show what you built, explain the
                      problem it solves, and share what you learned in the
                      process. Mentors give direct feedback. The community
                      engages. Ideas get sharper.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex min-h-[280px] flex-col justify-between rounded-3xl bg-brand-light p-8 sm:min-h-[300px] sm:p-10 lg:min-h-0 lg:p-9 xl:p-11">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-dark/40 px-3 py-2 sm:px-4">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-brand" />
                  <span className="text-[15px] font-medium text-dark">
                    Layer 02
                  </span>
                </div>
                <div className="mt-8 space-y-4 lg:mt-auto">
                  <h3 className="text-2xl font-semibold tracking-[-0.04em] text-dark sm:text-[28px] xl:text-[32px]">
                    Forward
                    <br />
                    Momentum
                  </h3>
                  <p className="text-base leading-[1.45] text-muted-foreground">
                    The next layer is getting connected to resources,
                    collaborators, and opportunities that take them further than
                    the lab.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <div className="max-w-md space-y-4 lg:max-w-none">
            <SectionLabel>How it Works</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[52px]">
              What Happens
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              A structured session designed to produce clarity, feedback, and
              forward movement.
            </p>
          </div>

          <ProgramStepsPanel items={practiceItems} intervalMs={4500} />
        </Container>
      </section>

      <section
        id="demo-days-register"
        className="scroll-mt-[calc(84px+1rem)] border-t border-muted-border"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative overflow-hidden bg-brand px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-16 xl:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(18, 104, 197, 0.28) 3px, transparent 3px), linear-gradient(90deg, rgba(18, 104, 197, 0.28) 3px, transparent 3px)",
                backgroundSize: "56px 56px",
              }}
            />
            <div className="relative z-10 mx-auto flex max-w-lg flex-col gap-6 lg:mx-0">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/70 px-3 py-2 sm:px-4">
                <span className="h-3 w-3 shrink-0 rounded-full bg-white" />
                <span className="text-[15px] font-medium text-white">
                  Register Your Interest
                </span>
              </div>
              <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-brand-light sm:text-[48px] xl:text-[52px]">
                Want to present
                <br />
                or just attend?
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-white sm:text-xl">
                We&apos;ll confirm details and send you everything you need
                ahead of the event.
              </p>
            </div>
          </div>

          <div className="bg-white px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-16">
            <div className="mx-auto max-w-xl lg:mx-0">
              <DemoDaysRegisterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
