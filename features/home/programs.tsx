import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import Image from "next/image";

const programs = [
  {
    title: "AI Programs",
    description:
      "Applied AI experimentation. Building tools that solve real problems in Global contexts. We explore, test, and ship experiments.",
    cta: "Explore",
    href: "/innovation/ai-lab",
    image: "/assets/images/programs/ai-programs.svg",
    imageAlt: "Person and AI robot working together",
    isPhoto: false,
  },
  {
    title: "Robotics",
    description:
      "Hardware meets software. Hands-on exposure to embedded systems, sensors, and physical computing from concept to working prototype.",
    cta: "Explore",
    href: "/innovation/robotics",
    image: "/assets/images/programs/robotics.svg",
    imageAlt: "Robotic arm prototype",
    isPhoto: false,
  },
  {
    title: "Demo Days",
    description:
      "Every build cycle ends in a public demo. Ideas get pressure-tested by real audiences, mentors, and the broader ecosystem, forcing quality and clarity.",
    cta: "Explore",
    href: "/innovation/demo-days",
    image: "/assets/images/programs/demo-days.jpg",
    imageAlt: "Demo day presentation with audience",
    isPhoto: true,
  },
  {
    title: "Workshops",
    description:
      "Monthly sessions on emerging tech, product thinking, and innovation practice. Practical, collaborative, and always grounded in what's useful.",
    cta: "View Schedule",
    href: "/innovation/workshops",
    image: "/assets/images/programs/workshops.jpg",
    imageAlt: "Workshop participants learning together",
    isPhoto: true,
  },
  {
    title: "Kids Code Club",
    description:
      "Technology education for young people aged 8–16. Creative, game-based, and designed to build computational thinking early, not just coding syntax.",
    cta: "Explore",
    href: "/innovation/kids-code-club",
    image: "/assets/images/programs/kids-code-club.jpg",
    imageAlt: "Kids coding on laptops",
    isPhoto: true,
  },
];

export function Programs() {
  return (
    <section className="py-20 bg-background">
      <Container>
        {/* Section header */}
        <div className="mb-10 space-y-4 sm:mb-12">
          <SectionLabel>What we do</SectionLabel>
          <h2 className="text-[36px] sm:text-5xl lg:text-[64px] font-semibold tracking-[-4%]  text-black ">
            Six tracks. One direction.
          </h2>
          <p className="max-w-2xl text-[18px] leading-[140%] text-black">
            RIL runs focused programs, not as separate departments, but as one
            connected innovation system.
          </p>
        </div>

        {/* Program cards */}
        <div className="space-y-6">
          {programs.map((program) => (
            <div
              key={program.title}
              className="flex flex-col sm:flex-row overflow-hidden rounded-[48px] sm:rounded-none sm:rounded-l-[48px] sm:rounded-r-[48px] border-2 border-muted-border"
            >
              {/* Left: text */}
              <div className="flex flex-col justify-between gap-8 p-6 sm:w-1/2 sm:gap-10 sm:p-10 lg:p-12 bg-white rounded-l-[46px]">
                <div className="space-y-4">
                  <h3 className="text-[32px] sm:text-[42px] lg:text-[52px] font-medium tracking-[-4%]  text-black ">
                    {program.title}
                  </h3>
                  <p className="text-[18px] leading-[140%] text-black">
                    {program.description}
                  </p>
                </div>
                <BrandButton href={program.href}>{program.cta}</BrandButton>
              </div>

              {/* Right: image */}
              <div className="sm:w-1/2 min-h-[280px] sm:min-h-[380px] overflow-hidden rounded-r-[46px] bg-brand-light">
                <Image
                  src={program.image}
                  width={500}
                  height={500}
                  alt={program.imageAlt}
                  className={
                    program.isPhoto
                      ? "h-full w-full object-cover"
                      : "h-full w-full object-contain"
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
