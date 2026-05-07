import { cn } from "@/lib/utils/cn";

type BadgeVariant = "brand" | "white";

export function EcosystemSplitSection({
  id,
  pill,
  badgeVariant,
  titleLines,
  darkSubtext,
  paragraphs,
}: {
  id?: string;
  pill: string;
  badgeVariant: BadgeVariant;
  titleLines: readonly string[];
  darkSubtext?: string;
  paragraphs: readonly string[];
}) {
  const badgeClass =
    badgeVariant === "white"
      ? "border border-brand bg-white/5"
      : "border border-brand bg-white/5";

  return (
    <section
      id={id}
      className="border-b border-muted-border scroll-mt-[calc(84px+1rem)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#0e0e0d] px-6 py-14 sm:px-10 sm:py-16 lg:px-32 lg:py-20">
          <div
            className={cn(
              "inline-flex w-fit items-center gap-2 rounded-full px-4 py-2",
              badgeClass,
            )}
          >
            <span
              className="size-3 shrink-0 rounded-full bg-brand"
              aria-hidden
            />
            <span className="text-[15px] font-medium text-white">{pill}</span>
          </div>
          <h2 className="mt-6 text-4xl font-bold leading-[1.06] tracking-[-0.04em] max-w-xl text-white sm:text-5xl lg:text-[52px]">
            {titleLines.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </h2>
          {darkSubtext ? (
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
              {darkSubtext}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col justify-center gap-6 bg-white px-6 py-14 sm:px-10 sm:py-16 lg:gap-7 lg:px-14 lg:py-20">
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className="max-w-xl text-base leading-relaxed text-foreground sm:text-lg"
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
