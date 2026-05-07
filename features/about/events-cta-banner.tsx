import { BrandButton } from "@/components/ui/brand-button";
import { EVENTS_CTA } from "@/constants/events";

export function EventsCtaBanner() {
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
          {EVENTS_CTA.title}
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-white/95 sm:text-xl">
          {EVENTS_CTA.description}
        </p>
        <BrandButton href={EVENTS_CTA.ctaHref} variant="white">
          {EVENTS_CTA.ctaLabel}
        </BrandButton>
      </div>
    </section>
  );
}
