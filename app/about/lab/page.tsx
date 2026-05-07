"use client";
import { BrandButton } from "@/components/ui/brand-button";
import { CoreValuesStrip } from "@/components/ui/core-values-strip";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { StepTimeline } from "@/components/ui/step-timeline";
import Image from "next/image";

const galleryImages = [
  "/assets/images/about/hero1.png",
  "/assets/images/about/hero2.png",
  "/assets/images/about/hero3.png",
];

const coreValueImages = [
  "/assets/images/about/coreValue1.png",
  "/assets/images/about/coreValue2.png",
  "/assets/images/about/coreValue3.png",
  "/assets/images/about/coreValue4.png",
  "/assets/images/about/coreValue5.png",
  "/assets/images/about/coreValue6.png",
];

const coreValues = [
  {
    title: "Collaboration",
    subtitle: "We believe that in working together, great things can happen.",
    image: coreValueImages[0],
  },
  {
    title: "Community",
    subtitle:
      "At RIL, We are committed to creating a community that empowers individuals and teams, while paving the way for our visionary work.",
    image: coreValueImages[1],
  },
  {
    title: "Integrity and Trust",
    subtitle:
      "Integrity is our core value, and it helps to ensure that we achieve our goals. We appreciate honesty and transparency, accountability and reliability.",
    image: coreValueImages[2],
  },
  {
    title: "Growth",
    subtitle:
      "We believe in continuous growth and improvement, which is why we expect every one of us to show improvement as they spend time with us.",
    image: coreValueImages[3],
  },
  {
    title: "Innovation",
    subtitle: "We are always looking foe new ways to solve problems.",
    image: coreValueImages[5],
  },
  {
    title: "Excellence/Quality",
    subtitle:
      "We apply expertise to ensure excellence in all endeavors going above and beyond the normal.",
    image: coreValueImages[4],
  },
];

const leaders = [
  {
    name: "Shammah Nei",
    role: "Director",
    image: "/assets/images/about/shammah.png",
  },
  {
    name: "Aije Bliss Isioma",
    role: "Chief Operating Officer",
    image: "/assets/images/about/bliss.png",
  },
  {
    name: "Tsav Barry",
    role: "Communications and Media Manager",
    image: "/assets/images/about/barry.png",
  },
  {
    name: "Oritsetsolayemi Lydia Odji",
    role: "Program Associate",
    image: "/assets/images/about/lydia.png",
  },
  {
    name: "Chidera Basil",
    role: "Brand and Product Designer",
    image: "/assets/images/about/chidera.png",
  },
  {
    name: "Michael Eyitayo",
    role: "Engineering Lead",
    image: "/assets/images/about/michael.png",
  },
  {
    name: "Daniel Ayanfe Ajayi",
    role: "Frontend Developer",
    image: "/assets/images/about/ayanfe.png",
  },
];

const aboutStorySteps = [
  {
    number: 1,
    title: "Our Mission",
    description:
      "Our mission is to move people forward through social, economic, and technological progress. We're enabling a culture of orchestrated development that supports technology enthusiasts, aspiring entrepreneurs, and well-meaning individuals and organizations in the quest to redefine our society and communities for the better.",
  },
  {
    number: 2,
    title: "Our Vision",
    description:
      "Our singular vision is to build a company capable of redefining our society and communities for the better.",
  },
];

export default function AboutLabPage() {
  return (
    <div className="bg-background pt-[84px]">
      <section className="py-16 sm:py-20">
        <Container className="space-y-10">
          <div className="flex flex-col items-center gap-3 text-center">
            <SectionLabel>Who we are</SectionLabel>
            <h1 className="text-[40px] font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-[56px] lg:text-[72px]">
              We are Renaissance
            </h1>
            <p className="text-base text-foreground sm:text-2xl">
              Small team. Serious work. Real impact.
            </p>
          </div>

          <div className="overflow-hidden pb-2">
            <div className="about-gallery-track  flex w-max gap-4">
              {[...galleryImages, ...galleryImages].map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className="relative h-[220px] w-[320px] shrink-0 overflow-hidden rounded-[24px] sm:h-[280px] sm:w-[420px] lg:h-[360px] lg:w-[524px]"
                >
                  <Image
                    src={src}
                    alt={`About gallery image ${(idx % galleryImages.length) + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="text-4xl font-semibold  tracking-[-4%] text-foreground sm:text-[52px]">
              Built because
              <br />
              the infrastructure
              <br />
              didn&apos;t exist.
            </h2>
          </div>

          <StepTimeline steps={aboutStorySteps} activationMode="all" />
        </Container>
      </section>

      <section className="bg-brand-surface py-20">
        <Container className="space-y-8 ">
          <div className="flex flex-col items-center gap-3 text-center">
            <SectionLabel>Our Core Values</SectionLabel>
            <h2 className="text-4xl font-semibold tracking-[-4%] text-foreground sm:text-[52px]">
              What values holds us together
            </h2>
          </div>

          <CoreValuesStrip items={coreValues} className="justify-center" />
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-center">
          <div className="flex items-end gap-6">
            <span className="-translate-y-4 self-start text-7xl font-semibold leading-none text-brand">
              &ldquo;
            </span>
            <p className="max-w-[540px] text-2xl font-medium tracking-[-4%] text-black sm:text-[32px]">
              Our singular vision is to build a company capable of redefining
              our society and communities for the better.
            </p>
            <span className="translate-y-4 self-end text-7xl font-semibold leading-none text-brand">
              &rdquo;
            </span>
          </div>

          <div className="rounded-[28px]  shadow-lg shadow-[#EBEBEB] bg-white p-5">
            <div className="relative h-[286px] overflow-hidden rounded-3xl bg-brand-light">
              <Image
                src="/assets/images/about/bigBoss.png"
                alt="Joseph Akintolayo portrait"
                fill
                className="object-contain"
              />
            </div>
            <div className="pt-5 text-center">
              <p className="text-2xl font-bold text-foreground">
                Joseph Akintolayo
              </p>
              <p className="text-lg text-foreground/80">Executive Chairman</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-dark py-20">
        <Container className="space-y-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <SectionLabel className="border-brand text-white [&>span:last-child]:text-white">
              Leadership Team
            </SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-white sm:text-[52px]">
              A team doing serious work.
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:overflow-x-auto lg:pb-2 lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden">
            {leaders.map((leader) => (
              <article
                key={leader.name}
                className="rounded-2xl p-3 text-white transition-colors lg:w-[202px] lg:shrink-0"
              >
                <div className="relative h-48 overflow-hidden rounded-2xl b">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <p className="pt-4 text-base font-bold">{leader.name}</p>
                <p className="pt-1 text-xs text-[#999998]">{leader.role}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-brand py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(18, 104, 197, 0.28) 3px, transparent 3px), linear-gradient(90deg, rgba(18, 104, 197, 0.28) 3px, transparent 3px)",
            backgroundSize: "84px 84px",
          }}
        />
        <Container className="relative z-10 flex flex-col items-center gap-4 text-center">
          <h2 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.04em] text-brand-light sm:text-[64px]">
            Want to be
            <br />
            part of what&apos;s next?
          </h2>
          <p className="text-lg text-white sm:text-xl">
            The lab is open. The community is here. The work is real.
          </p>
          <BrandButton href="/contact" variant="white">
            Get in Touch
          </BrandButton>
        </Container>
      </section>

      <style jsx>{`
        .about-gallery-track {
          animation: about-gallery-marquee 26s linear infinite;
        }

        @keyframes about-gallery-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-50% - 0.5rem));
          }
        }
      `}</style>
    </div>
  );
}
