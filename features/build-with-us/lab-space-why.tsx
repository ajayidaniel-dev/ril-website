import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";

export type LabSpaceWhyCard = {
  title: string;
  description: string;
  image: string;
};

type LabSpaceWhyProps = {
  pill: string;
  title: string;
  cards: readonly LabSpaceWhyCard[];
};

export function LabSpaceWhy({ pill, title, cards }: LabSpaceWhyProps) {
  return (
    <section className="border-b border-muted-border bg-background py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <SectionLabel className="border-muted-border bg-card">
          {pill}
        </SectionLabel>
        <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[44px]">
          {title}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {cards.map((card) => (
            <article
              key={card.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-muted-border bg-card shadow-[0_1px_0_rgba(0,0,0,0.02)]"
            >
              <div className="relative aspect-16/11 w-full shrink-0 overflow-hidden bg-muted">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  sizes="(min-width: 1024px) 400px, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-lg font-bold leading-snug tracking-[-0.02em] text-foreground sm:text-xl">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
