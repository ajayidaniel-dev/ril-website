import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";

type TalentCard = { title: string; description: string };

export function EcosystemTalents({
  pill,
  titleLines,
  description,
  ctaHref,
  ctaLabel,
  cards,
}: {
  pill: string;
  titleLines: readonly string[];
  description: string;
  ctaHref: string;
  ctaLabel: string;
  cards: readonly TalentCard[];
}) {
  return (
    <section className="border-b border-muted-border bg-white py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div className="max-w-lg space-y-6 lg:max-w-none lg:pt-1">
            <SectionLabel className="border-brand bg-card">{pill}</SectionLabel>
            <h2 className="text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-black sm:text-5xl lg:text-[52px]">
              {titleLines.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h2>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
            <BrandButton href={ctaHref}>{ctaLabel}</BrandButton>
          </div>
          <div className="flex flex-col gap-4 sm:gap-5">
            {cards.map((card, idx) => {
              const active = idx === 0;
              return (
                <div
                  key={card.title}
                  className={cn(
                    "grid overflow-hidden rounded-2xl sm:grid-cols-[minmax(72px,100px)_1fr] sm:rounded-3xl",
                    active
                      ? "border-2 border-brand shadow-sm"
                      : "border border-transparent bg-[#f2f2f2]",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center justify-center px-3 py-5 sm:py-6",
                      active ? "bg-brand" : "bg-[#e8e8e8]",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[28px] font-semibold leading-none tracking-[-0.03em] sm:text-[32px]",
                        active ? "text-white" : "text-[#b8b8b8]",
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="bg-white px-4 py-4 sm:px-6 sm:py-5">
                    <h3 className="text-lg font-bold text-black sm:text-xl">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
