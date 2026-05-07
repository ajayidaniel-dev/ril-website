import { BrandButton } from "@/components/ui/brand-button";

type EcosystemCtaContent = {
  titleLines: readonly [string, string];
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

export function EcosystemCtaBanner({
  content,
}: {
  content: EcosystemCtaContent;
}) {
  return (
    <section className="relative overflow-hidden bg-brand px-4 py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18, 104, 197, 0.12) 3px, transparent 3px), linear-gradient(90deg, rgba(18, 104, 197, 0.12) 3px, transparent 3px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <h2 className="text-4xl font-bold leading-[1.1] tracking-[-0.04em] text-white sm:text-5xl lg:text-[56px]">
          {content.titleLines[0]}
          <br />
          {content.titleLines[1]}
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-white/95 sm:text-xl">
          {content.description}
        </p>
        <BrandButton href={content.ctaHref} variant="white">
          {content.ctaLabel}
        </BrandButton>
      </div>
    </section>
  );
}
