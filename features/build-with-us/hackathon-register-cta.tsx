import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";

type HackathonRegisterCtaContent = {
  title: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

export function HackathonRegisterCta({
  content,
}: {
  content: HackathonRegisterCtaContent;
}) {
  return (
    <section className="relative overflow-hidden bg-brand px-4 py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18, 104, 197, 0.1) 6px, transparent 6px), linear-gradient(90deg, rgba(18, 104, 197, 0.1) 6px, transparent 3px)",
          backgroundSize: "84px 84px",
        }}
      />
      <Container className="relative z-10 max-w-3xl text-center">
        <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.04em] text-white sm:text-5xl lg:text-[52px]">
          {content.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          {content.description}
        </p>
        <div className="mt-8 flex justify-center">
          <BrandButton href={content.ctaHref} variant="white">
            {content.ctaLabel}
          </BrandButton>
        </div>
      </Container>
    </section>
  );
}
