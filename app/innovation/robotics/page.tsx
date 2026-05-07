import Image from "next/image";
import { Play } from "lucide-react";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { ProgramStepsPanel } from "@/components/ui/program-steps-panel";
import { SectionLabel } from "@/components/ui/section-label";
import { AutoStepTimeline } from "@/components/ui/auto-step-timeline";
import Link from "next/link";

const ROBOTICS_PAGE_ART = "/assets/images/innovation/roboticarm.png";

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
    active: true,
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
    active: false,
  },
];

const practiceItems = [
  {
    title: "Embedded systems and components",
    description:
      "Get hands-on with microcontrollers, sensors, actuators, and circuits. Learn how hardware and software interact at a fundamental level.",
  },
  {
    title: "Design, build, and test prototypes",
    description:
      "Move from idea to working prototype through structured design and build sprints. Iteration is the method. You build, test, and improve.",
  },
  {
    title: "Collaborate across disciplines",
    description:
      "Robotics requires software thinking, hardware understanding, and design intuition. You are working with people whose skills complement yours.",
  },
  {
    title: "Debug in the real world",
    description:
      "Physical systems fail in ways software doesn't. You'll learn to debug across code, connections, and components.",
  },
  {
    title: "Present at Demo Days",
    description:
      "Every cycle ends in a public demo. You'll show what you built, explain how it works, and receive direct feedback from the community and mentors.",
  },
];

const whoItsFor = [
  {
    number: 1,
    title: "Engineers",
    description:
      "Software and electrical engineers who want to bridge the gap between code and physical systems.",
  },
  {
    number: 2,
    title: "Makers",
    description:
      "People who like to build, tinker, and figure out how things work with structured guidance and real components.",
  },
  {
    number: 3,
    title: "Curious Builders",
    description:
      "No background required. If you're fascinated by how machines move and want to build one. Start here.",
  },
  {
    number: 4,
    title: "Developers",
    description:
      "Coders who want to go beyond the screen and experience computing as a physical, spatial discipline.",
  },
];

export default function RoboticsPage() {
  return (
    <>
      <section className="border-b border-muted-border bg-background pb-0 pt-[calc(84px+3.5rem)]">
        <Container className="space-y-24 px-0">
          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
            <SectionLabel>Robotics</SectionLabel>
            <h1 className="mt-4 text-[44px] font-bold leading-[1.03] tracking-[-4%] text-black sm:text-[68px]">
              Build Things that Move
              <br />
              in the Real World.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-black sm:text-[18px]">
              Learn to think about computing in physical, spatial terms. From
              concept to working prototype.
            </p>
            <div className="mt-8">
              <BrandButton href="/contact">Register Now</BrandButton>
            </div>
          </div>
        </Container>
        <div className="mt-20 border-t border-b border-muted-border bg-white">
          <div className="mx-auto grid max-w-[1220px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {innovationTabs.map((tab) => (
              <Link
                key={tab.label}
                href={tab.href}
                className={`border-r border-muted-border px-6 py-3 transition-colors ${
                  tab.active
                    ? "bg-[#212120] text-white"
                    : "bg-white text-foreground hover:bg-muted/40"
                }`}
              >
                <p
                  className={`text-sm font-medium leading-none ${
                    tab.active ? "text-white" : "text-black"
                  }`}
                >
                  {tab.index}
                  <span className="ml-1 text-brand">•</span>
                  {tab.active ? (
                    <span className="ml-1 text-[12px] font-medium uppercase text-white">
                      Current
                    </span>
                  ) : null}
                </p>
                <p className="mt-2 text-[22px] font-bold">{tab.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24">
        <div className="grid w-full grid-cols-1 lg:grid-cols-2 lg:items-stretch">
          <div className="flex flex-col bg-dark px-8 pb-20 pt-14 sm:px-12 sm:pb-24 sm:pt-16 lg:px-20 lg:pb-28 lg:pt-20 xl:px-28">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/55 px-4 py-2">
              <span className="h-3 w-3 shrink-0 rounded-full bg-brand" />
              <span className="text-[15px] font-medium text-white">
                What it is
              </span>
            </div>
            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-white sm:mt-7 sm:text-[52px] sm:leading-[1.08]">
              Physical Computing.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-[1.55] text-[#bababa] sm:text-[16px]">
              The ability to make something physical from an idea. Projects
              range from simple automation experiments to full prototype
              systems.
            </p>
            <div className="mt-16 lg:mt-8 max-w-lg space-y-5 text-base leading-[1.55] text-[#bababa] sm:text-[16px]">
              <p>Make things that exist in the real world.</p>
              <p>
                Work with hardware, microcontrollers, sensors, actuators, and
                learn to think about computing in physical, spatial terms.
              </p>
              <p>
                You&apos;ll gain hands-on experience across the full hardware
                and software stack and building prototypes that actually do
                something in the real world.
              </p>
              <p>
                Fascinated by how things move? The Robotics track is built
                around building.
              </p>
            </div>
          </div>

          <div className="relative isolate min-h-[300px] overflow-hidden bg-[#bfdeff] sm:min-h-[360px] lg:min-h-0 lg:h-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0 py-16 select-none"
            >
              <span className="bg-linear-to-b from-[#5ca6eb]/55 to-[#bfdeff] bg-clip-text font-semibold text-[clamp(3rem,14vw,10.5rem)] leading-[0.92] tracking-[-0.06em] text-transparent">
                Robotics
              </span>
              <span className="-mt-1 bg-linear-to-b from-[#5ca6eb]/55 to-[#bfdeff] bg-clip-text font-semibold text-[clamp(3rem,14vw,10.5rem)] leading-[0.92] tracking-[-0.06em] text-transparent">
                Robotics
              </span>
              <span className="-mt-1 bg-linear-to-b from-[#5ca6eb]/55 to-[#bfdeff] bg-clip-text font-semibold text-[clamp(3rem,14vw,10.5rem)] leading-[0.92] tracking-[-0.06em] text-transparent">
                Robotics
              </span>
            </div>
            <div className="relative z-10 mx-auto h-[min(42vh,400px)] w-full max-w-[620px] px-6 pb-10 pt-14 sm:h-[min(44vh,440px)] sm:px-8 sm:pt-16 lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-8 lg:mx-0 lg:h-auto lg:max-w-none lg:px-10 lg:pb-12 lg:pt-0 xl:top-10 xl:px-14 xl:pb-14">
              <Image
                src={ROBOTICS_PAGE_ART}
                alt="Industrial robotic arm"
                fill
                sizes="(min-width: 1024px) 50vw, 92vw"
                className="object-contain object-[center_82%] sm:object-[center_78%] lg:object-[56%_62%]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <SectionLabel>The Program</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[52px]">
              What You&apos;ll
              <br />
              Actually do
            </h2>
            <p className="max-w-xs text-lg text-foreground/75">
              The Robotics track is structured around building.
            </p>
          </div>

          <ProgramStepsPanel items={practiceItems} intervalMs={4500} />
        </Container>
      </section>

      <section className="relative border-y border-muted-border">
        <div className="relative aspect-21/9 min-h-[280px] w-full overflow-hidden md:min-h-[420px]">
          <Image
            src="/assets/images/programs/kids-code-club.jpg"
            alt="Participants building robots on the floor"
            fill
            className="object-cover"
            sizes="100vw"
            priority={false}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label="Play robotics showcase video"
              className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-brand shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 md:h-32 md:w-32"
            >
              <Play
                className="ml-1 h-10 w-10 md:h-12 md:w-12"
                fill="currentColor"
                strokeWidth={0}
              />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.2fr] lg:items-start">
          <div className="space-y-4">
            <SectionLabel>Who it&apos;s for</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[52px]">
              If you want to make things move,
              <br />
              this is your track.
            </h2>
            <p className="max-w-md text-base text-foreground/75 sm:text-[16px]">
              Anyone with an interest in physical systems, from trained
              engineers to complete beginners who just want to understand how
              things work.
            </p>
          </div>
          <AutoStepTimeline steps={whoItsFor} intervalMs={3800} />
        </Container>
      </section>

      <section className="relative overflow-hidden bg-brand py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(18, 104, 197, 0.28) 3px, transparent 3px), linear-gradient(90deg, rgba(18, 104, 197, 0.28) 3px, transparent 3px)",
            backgroundSize: "84px 84px",
          }}
        />
        <Container className="relative z-10 flex flex-col items-center gap-4 py-12 text-center">
          <h2 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.04em] text-brand-light sm:text-[64px]">
            Ready to build things
            <br />
            that move?
          </h2>
          <p className="max-w-xl text-lg text-white sm:text-xl">
            Application Open! Apply and we&apos;ll reach out within a few days
            to confirm your spot and share what to expect.
          </p>
          <BrandButton href="/contact" variant="white">
            Apply Now
          </BrandButton>
        </Container>
      </section>
    </>
  );
}
