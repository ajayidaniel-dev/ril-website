import { BrandButton } from "@/components/ui/brand-button";
import {
  ChatGptIcon,
  ClaudeIcon,
  GeminiIcon,
  PerplexityIcon,
} from "@/components/icons/ai-model-icons";
import { Container } from "@/components/ui/container";

import { ProgramStepsPanel } from "@/components/ui/program-steps-panel";
import { SectionLabel } from "@/components/ui/section-label";
import Link from "next/link";
import { AutoStepTimeline } from "@/components/ui/auto-step-timeline";

const innovationTabs = [
  {
    label: "AI Programs",
    href: "/innovation/ai-lab",
    index: "01",
    active: true,
  },
  { label: "Robotics", href: "/innovation/robotics", index: "02" },
  { label: "Demo Days", href: "/innovation/demo-days", index: "03" },
  { label: "Workshops", href: "/innovation/workshops", index: "04" },
  {
    label: "Kids Code Clubs (KCC)",
    href: "/innovation/kids-code-club",
    index: "05",
  },
];

const practiceItems = [
  {
    title: "Prototype AI-powered tools",
    description:
      "Build functional micro-applications powered by AI, from text processors to classification tools to API-connected products. Real output, not exercises.",
  },
  {
    title: "Explore models, datasets, and evaluation",
    description:
      "Work with open-source models and real datasets. Understand how to evaluate what you build, not just whether it runs, but whether it's useful.",
  },
  {
    title: "Collaborate on problem-scoped challenges",
    description:
      "Work in teams on defined problems. Learn to scope, build, and ship under pressure alongside people with different skill sets.",
  },
  {
    title: "Present at Demo Days",
    description:
      "You'll present your work to the community, get direct feedback from mentors, and explain what you built and why.",
  },
  {
    title: "Ship experiments to the RIL Playground",
    description:
      "Projects from each cycle go live on the Playground, publicly accessible, open source, and part of a growing library of community-built AI tools.",
  },
];

const prototypeTracks = [
  {
    tag: "AI · Open Source",
    title: "Text2SQL",
    description:
      "A tool that converts natural language queries into SQL, making databases accessible to people who don't write SQL.",
    href: "/innovation/playground",
  },
  {
    tag: "Education",
    title: "TechNavigator AI",
    description:
      "An AI tool that creates personalized learning paths for tech careers - frontend, backend, or DevOps.",
    href: "/innovation/playground",
  },
  {
    tag: "Careers",
    title: "TechPrep",
    description:
      "A tool for aspiring tech professionals to practice interview problems, get expert feedback, and prepare with mock interviews and past questions.",
    href: "/innovation/playground",
  },
];

const whoItsFor = [
  {
    number: 1,
    title: "Developers",
    description:
      "Engineers who want to move from building apps to building AI-powered products and automated systems.",
  },
  {
    number: 2,
    title: "Data Enthusiasts",
    description:
      "People excited about data who want to build practical machine learning solutions and applied tools.",
  },
  {
    number: 3,
    title: "Product Thinkers",
    description:
      "Designers and product owners who want to understand what AI can solve and ship useful AI experiences.",
  },
  {
    number: 4,
    title: "Curious Beginners",
    description:
      "No technical background needed. If you want to understand how AI works, you can start right now.",
  },
];

export default function AiLabPage() {
  return (
    <>
      <section className="border-b border-muted-border bg-background pb-0 pt-[calc(84px+3.5rem)]">
        <Container className="space-y-24 px-0">
          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
            <div className="pointer-events-none absolute left-0 top-8 hidden md:block">
              <span className="absolute left-1/2 top-[-32px] h-[32px] w-px -translate-x-1/2 bg-[#9F9F9F] opacity-80" />
              <span className="absolute left-1/2 bottom-[-24px] h-[24px] w-px -translate-x-1/2 bg-[#9F9F9F] opacity-40" />
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-xl border border-muted-border bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                <ClaudeIcon className="h-[30px] w-[30px]" />
              </div>
            </div>
            <div className="pointer-events-none absolute right-0 top-8 hidden md:block">
              <span className="absolute left-1/2 top-[-32px] h-[32px] w-px -translate-x-1/2 bg-[#9F9F9F] opacity-80" />
              <span className="absolute left-1/2 bottom-[-24px] h-[24px] w-px -translate-x-1/2 bg-[#9F9F9F] opacity-40" />
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-xl border border-muted-border bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                <ChatGptIcon className="h-[28px] w-[28px]" />
              </div>
            </div>
            <div className="pointer-events-none absolute left-[18%] top-[280px] hidden md:block">
              <span className="absolute left-1/2 top-[-32px] h-[32px] w-px -translate-x-1/2 bg-[#9F9F9F] opacity-80" />
              <span className="absolute left-1/2 bottom-[-24px] h-[24px] w-px -translate-x-1/2 bg-[#9F9F9F] opacity-40" />
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-xl border border-muted-border bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                <GeminiIcon className="h-[28px] w-[28px]" />
              </div>
            </div>
            <div className="pointer-events-none absolute right-[18%] top-[280px] hidden md:block">
              <span className="absolute left-1/2 top-[-32px] h-[32px] w-px -translate-x-1/2 bg-[#9F9F9F] opacity-80" />
              <span className="absolute left-1/2 bottom-[-24px] h-[24px] w-px -translate-x-1/2 bg-[#9F9F9F] opacity-40" />
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-xl border border-muted-border bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                <PerplexityIcon className="h-[28px] w-[28px]" />
              </div>
            </div>
            <SectionLabel>AI Lab</SectionLabel>
            <h1 className="mt-4 text-[44px] font-bold leading-[1.03] tracking-[-4%] text-black sm:text-[68px]">
              AI that&apos;s Grounded
              <br />
              in Real Context
            </h1>
            <p className="mt-4 max-w-2xl text-base  text-black sm:text-[18px]">
              Applied AI experimentation. Explore, build and test ideas against
              real problems in Africa and global contexts.
            </p>
            <div className="mt-8">
              <BrandButton href="/contact">Join the Lab</BrandButton>
            </div>
          </div>
        </Container>
        <div className="border-t border-b border-muted-border mt-20 bg-white">
          <div className="mx-auto grid max-w-[1220px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {innovationTabs.map((tab) => (
              <Link
                key={tab.label}
                href={tab.href}
                className={`border-r border-muted-border  px-6 py-3 transition-colors  ${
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
                    <span className="ml-1 text-[12px] font-medium uppercase  text-white">
                      Current
                    </span>
                  ) : null}
                </p>
                <p className="mt-2  text-[22px] font-bold ">{tab.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24">
        <div className="grid w-full lg:grid-cols-[0.42fr_0.58fr]">
          <div className="bg-dark px-8 pt-16 pb-24 sm:px-12 lg:px-32 sm:pb-32">
            <SectionLabel className="w-fit border-brand [&>span:last-child]:text-white">
              What it is
            </SectionLabel>
            <h2 className="mt-5 text-5xl font-semibold  text-white sm:text-[52px]">
              Applied AI
            </h2>
            <p className="mt-5 max-w-md text-base leading-[1.45] text-white/80 sm:text-[18px]">
              Work with tools, frameworks, and open-source models that are
              accessible, relevant, and buildable with the resources available
              here.
            </p>
          </div>

          <div className="bg-white px-8 pt-16 pb-24 sm:px-12 lg:px-32 sm:pb-32">
            <h3 className="text-2xl font-semibold  text-foreground sm:text-[36px]">
              Experimentation over theory.
            </h3>
            <div className="mt-6 space-y-6 text-base  text-black sm:text-[20px]">
              <p>
                Our AI programs focus on applied experimentation. Building
                things that work, testing ideas against actual constraints, and
                learning through the process of making.
              </p>
              <p>
                We work with open-source models, and orient every experiment
                toward real problems in African and global contexts.
              </p>
              <p>
                The goal is always to ship something. The AI track meets you
                where you are and moves you toward where you want to go.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <SectionLabel>The Program</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[52px]">
              What you&apos;ll
              <br />
              Actually do
            </h2>
            <p className="text-lg text-foreground/75">
              Build practical AI systems through weekly delivery cycles.
            </p>
          </div>

          <ProgramStepsPanel items={practiceItems} intervalMs={4500} />
        </Container>
      </section>

      <section className="py-16 border-b border-muted-border">
        <div className="border-y border-muted-border">
          <Container className="grid gap-8 py-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-start">
              <div className="space-y-3">
                <SectionLabel>From the Playground</SectionLabel>
                <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[56px]">
                  Built By The
                  <br />
                  Community.
                </h2>
              </div>
              <p className="max-w-xl pt-1 text-base leading-[1.45] text-foreground/75 sm:text-lg">
                These projects were built by RIL participants through the AI
                track and are now live on the Playground. Open source,
                community-built, publicly accessible.
              </p>
            </div>
            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                aria-label="Previous project"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-muted-border text-xl text-foreground/75 transition-colors hover:bg-muted"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next project"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-muted-border text-xl text-foreground/75 transition-colors hover:bg-muted"
              >
                →
              </button>
            </div>
          </Container>
        </div>

        <div className="border-b border-muted-border ">
          <div className="grid md:grid-cols-3 ">
            {prototypeTracks.map((track) => (
              <article
                key={track.title}
                className="flex min-h-[284px] flex-col border-r border-muted-border bg-white last:border-r-0 px-12 lg:px-18 md:min-h-[316px]"
              >
                <div className="flex-1 px-6 pt-8 pb-6">
                  <span className="inline-flex rounded-full border border-[#A9CFEF] px-3 py-1 text-xs font-medium text-foreground/75">
                    ⌘&nbsp;&nbsp;{track.tag}
                  </span>
                  <h3 className="mt-4 text-[40px] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-base leading-[1.45] text-foreground/75">
                    {track.description}
                  </p>
                </div>
                <Link
                  href={track.href}
                  className="flex items-center justify-start gap-2 border-t border-muted-border px-6 py-4 text-base text-foreground/75 transition-colors hover:bg-muted/30"
                >
                  <span>Enter</span>
                  <span className="text-md leading-none">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
        <Container className="flex justify-center py-8">
          <BrandButton href="/innovation/playground">
            Explore the Playground
          </BrandButton>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.2fr] lg:items-start">
          <div className="space-y-4">
            <SectionLabel>Who it&apos;s for</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[52px]">
              You don&apos;t need to
              <br />
              be an AI engineer
              <br />
              to join.
            </h2>
            <p className="max-w-md text-base text-foreground/75 sm:text-[16px]">
              It is designed for people who want to understand and build with
              AI. What matters is curiosity and a willingness to build.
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
        <Container className="relative z-10 flex py-12 flex-col items-center gap-4 text-center">
          <h2 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.04em] text-brand-light sm:text-[64px]">
            Ready to build with AI?
          </h2>
          <p className="text-lg text-white sm:text-xl">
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
