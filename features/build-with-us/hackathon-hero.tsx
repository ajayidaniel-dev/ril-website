import { Send } from "lucide-react";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";

/** Plane sits just outside the pill corner, pointing up-right or up-left like the design. */
type HackathonHeroFloat = {
  label: string;
  className: string;
  plane: "tr" | "tl";
};

type HackathonHeroContent = {
  pill: string;
  titleLines: readonly [string, string];
  description: string;
  ctaHref: string;
  ctaLabel: string;
  floats: readonly HackathonHeroFloat[];
};

const floatPillClass =
  "rounded-full border border-[#b8d4f5] bg-[#D1E5FF] px-3.5 py-2 text-[13px] font-semibold tracking-[-0.02em] text-[#1268c5] shadow-[0_1px_2px_rgba(23,122,229,0.08)] sm:px-4 sm:py-2 sm:text-sm";

const floatPlaneClass = "h-4 w-4 text-[#6ba8eb] sm:h-[18px] sm:w-[18px]";

export function HackathonHero({ content }: { content: HackathonHeroContent }) {
  return (
    <section className="border-b border-muted-border bg-[#F9F9F9] pb-20 pt-[calc(84px+3.5rem)] sm:pb-24 sm:pt-[calc(84px+4rem)] lg:pb-32 lg:pt-[calc(84px+5rem)]">
      <Container className="px-0">
        <div className="relative mx-auto flex min-h-[320px] w-full max-w-4xl flex-col items-center px-4 text-center sm:min-h-[360px] sm:px-6 md:min-h-[400px] lg:min-h-[420px] lg:px-10">
          {content.floats.map((f) => (
            <div
              key={f.label}
              className={cn(
                "pointer-events-none absolute z-10 hidden md:block",
                f.className,
              )}
              aria-hidden
            >
              <div className="relative inline-flex">
                <Send
                  className={cn(
                    floatPlaneClass,
                    "absolute z-20 drop-shadow-sm",
                    f.plane === "tr" &&
                      "-right-2.5 -top-2.5 -rotate-4 sm:-right-3 sm:-top-3",
                    f.plane === "tl" &&
                      "-left-2.5 -top-2.5 -scale-x-100 -rotate-28 sm:-left-3 sm:-top-3",
                  )}
                  strokeWidth={2.25}
                  aria-hidden
                />
                <span className={floatPillClass}>{f.label}</span>
              </div>
            </div>
          ))}

          <SectionLabel className="border-brand bg-card">
            {content.pill}
          </SectionLabel>
          <h1 className="mt-4 text-[44px] font-bold leading-[1.03] tracking-[-0.04em] text-[#111111] sm:text-[56px] lg:text-[68px]">
            {content.titleLines[0]}
            <br />
            {content.titleLines[1]}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-black sm:text-[18px]">
            {content.description}
          </p>
          <div className="mt-8">
            <BrandButton href={content.ctaHref}>{content.ctaLabel}</BrandButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
