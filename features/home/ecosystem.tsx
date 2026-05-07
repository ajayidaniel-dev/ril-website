import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";

const cards = [
  {
    title: "Community network",
    description:
      "A network of builders across Nigeria and beyond. The people you meet here are the ones who refer you, hire you, and build with you.",
    href: "/ecosystem/community",
  },
  {
    title: "Innovation Pipeline",
    description:
      "Projects don't stop at the lab. Experiments get connected to collaborators and opportunities that take them further.",
    href: "/ecosystem/pipeline",
  },
  {
    title: "Talent Development",
    description:
      "We track what you build and what you're capable of. When opportunities come in as jobs, freelance gigs, contracts, we know who to call.",
    href: "/ecosystem/talent",
  },
];

export function Ecosystem() {
  return (
    <section className="py-20 bg-brand-surface">
      <Container>
        {/* Header */}
        <div className="mb-12">
          <SectionLabel className="mb-6">The RIL Ecosystem</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-16 mt-6">
            <h2 className="text-5xl sm:text-[64px] font-semibold tracking-[-4%] text-black leading-[1.1] lg:max-w-[660px]">
              The lab connects.
              <br />
              The ecosystem opens.
            </h2>
            <p className="text-lg sm:text-xl text-black  lg:max-w-[450px] lg:pt-4">
              Being part of the lab means more than access to programs. It means
              access to the right connections, at the right time.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col justify-between gap-8 rounded-[40px] border-2 border-muted-border bg-white p-8"
            >
              <div className="space-y-3">
                <h3 className="text-[24px]  lg:text-[32px] font-medium tracking-[-4%]  text-black ">
                  {card.title}
                </h3>
                <p className="text-[16px] text-black">{card.description}</p>
              </div>
              <BrandButton href={card.href}>Explore</BrandButton>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
