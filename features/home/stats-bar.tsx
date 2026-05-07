import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

export type StatsBarStat = { value: string; label: string };

const DEFAULT_STATS: StatsBarStat[] = [
  { value: "200+", label: "Community\nMembers" },
  { value: "12+", label: "Projects\nPrototyped" },
  { value: "6", label: "Years\nrunning" },
  { value: "30+", label: "Workshops\nand Events" },
];

function statsGridColsClass(count: number) {
  if (count <= 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-2";
  if (count === 3) return "grid-cols-3";
  return "grid-cols-4";
}

export function StatsBar({
  stats = DEFAULT_STATS,
  className,
}: {
  stats?: readonly StatsBarStat[];
  className?: string;
}) {
  const list = [...stats];

  return (
    <section className={cn("bg-background py-5 sm:py-10 lg:py-8", className)}>
      <div className="mx-auto flex w-full max-w-[1520px] items-center">
        <div className="hidden h-[4px] w-1/3 flex-1 items-center justify-end gap-2 lg:flex">
          <div className="h-[2px] w-1/3 rounded-full bg-brand-light" />
          <div className="h-[2px] w-1/3 rounded-full bg-brand-light" />
          <div className="h-[2px] w-1/3 rounded-full bg-brand-light" />
        </div>

        <Container className="shrink-0 px-0 lg:max-w-[980px]">
          <div className="relative z-10 mx-auto rounded-[20px] bg-dark px-4 py-4 sm:rounded-[28px] sm:px-8 sm:py-7 lg:rounded-[22px] lg:px-12 lg:py-8">
            <div
              className={cn(
                "grid items-center gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-y-6",
                statsGridColsClass(list.length),
              )}
            >
              {list.map((stat, i) => (
                <div
                  key={`${stat.value}-${i}`}
                  className="flex items-center justify-center gap-2 sm:gap-3 lg:gap-4"
                >
                  <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3">
                    <span className="text-[26px] leading-none font-semibold tracking-[-1px] text-brand sm:text-[43px] sm:tracking-[-1.4px]">
                      {stat.value}
                    </span>
                    <span className="whitespace-pre-line text-[10px] leading-3 text-white/80 sm:text-sm sm:leading-5">
                      {stat.label}
                    </span>
                  </div>
                  {i < list.length - 1 && (
                    <div className="ml-3 hidden h-11 w-px border-l-2 border-dashed border-brand-light/60 sm:block lg:ml-4" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>

        <div className="hidden h-[4px] w-1/3 flex-1 items-center justify-start gap-2 lg:flex">
          <div className="h-[2px] w-1/3 rounded-full bg-brand-light" />
          <div className="h-[2px] w-1/3 rounded-full bg-brand-light" />
          <div className="h-[2px] w-1/3 rounded-full bg-brand-light" />
        </div>
      </div>
    </section>
  );
}
