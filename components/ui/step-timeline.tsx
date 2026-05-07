"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

export interface StepTimelineItem {
  number: number;
  title: string;
  /** Plain paragraph body (omit if using `bullets`). */
  description?: string;
  /** Renders a list instead of `description` when set. */
  bullets?: string[];
}

interface StepTimelineProps {
  steps: StepTimelineItem[];
  activeStepIndex?: number;
  activationMode?: "single" | "all";
  /** When true, the segment after the active step uses brand color (single mode only). */
  brandConnectorFromActive?: boolean;
  /** When false, inactive steps keep full-opacity titles and body (still use inactive marker style). */
  muteInactiveContent?: boolean;
  /**
   * When true (and `activationMode` is `"single"`), the highlighted step follows scroll
   * like the Lab Space amenities list. Ignored when `activationMode` is `"all"`.
   */
  syncActiveOnScroll?: boolean;
  className?: string;
}

export function StepTimeline({
  steps,
  activeStepIndex = 0,
  activationMode = "single",
  brandConnectorFromActive = false,
  muteInactiveContent = true,
  syncActiveOnScroll = false,
  className,
}: StepTimelineProps) {
  const scrollMode =
    syncActiveOnScroll && activationMode === "single" && steps.length > 0;

  const [scrollActiveIndex, setScrollActiveIndex] = useState(activeStepIndex);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stepWatchKey = steps
    .map(
      (s) =>
        `${s.number}:${s.title}:${s.description ?? ""}:${(s.bullets ?? []).join("·")}`,
    )
    .join("|");

  useEffect(() => {
    if (!scrollMode) return;

    const observers: IntersectionObserver[] = [];
    const opts: IntersectionObserverInit = {
      root: null,
      rootMargin: "-42% 0px -42% 0px",
      threshold: 0,
    };

    steps.forEach((_, i) => {
      const el = rowRefs.current[i];
      if (!el) return;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) setScrollActiveIndex(i);
      }, opts);
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [scrollMode, stepWatchKey]); // eslint-disable-line react-hooks/exhaustive-deps -- stepWatchKey tracks steps content

  return (
    <div className={cn("relative", className)}>
      {steps.map((step, i) => {
        const effectiveIndex = scrollMode ? scrollActiveIndex : activeStepIndex;
        const isActive = activationMode === "all" ? true : i === effectiveIndex;
        const contentMuted =
          muteInactiveContent && activationMode === "single" && !isActive;
        const connectorBrand =
          brandConnectorFromActive &&
          activationMode === "single" &&
          i === effectiveIndex;

        const connectorClass =
          scrollMode && brandConnectorFromActive
            ? i < effectiveIndex
              ? "bg-brand/40"
              : i === effectiveIndex
                ? "bg-brand"
                : "bg-border"
            : connectorBrand
              ? "bg-brand"
              : "bg-border";

        return (
          <div
            key={`${step.number}-${i}`}
            ref={(el) => {
              if (scrollMode) rowRefs.current[i] = el;
            }}
            className="flex gap-6"
          >
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-lg text-[16px] font-semibold transition-colors",
                  isActive
                    ? "bg-brand text-white"
                    : "border border-[#EBEBEB] bg-white text-black/30",
                )}
                aria-current={isActive ? "step" : undefined}
              >
                {step.number}
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    "my-2 min-h-[60px] w-px flex-1 transition-colors",
                    connectorClass,
                  )}
                />
              )}
            </div>

            <div
              className={cn(i < steps.length - 1 ? "pb-12" : "pb-0", "min-w-0")}
            >
              <h3
                className={cn(
                  "text-[20px] font-medium tracking-[-4%] text-black lg:text-[36px]",
                  contentMuted ? "text-black/40" : "text-black font-semibold",
                )}
              >
                {step.title}
              </h3>
              {step.bullets?.length ? (
                <ul
                  className={cn(
                    "mt-2 list-disc space-y-2 pl-5 text-[16px] leading-[140%] lg:text-[18px]",
                    contentMuted ? "text-black/40" : "text-black",
                  )}
                >
                  {step.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : step.description ? (
                <p
                  className={cn(
                    "mt-2 text-[16px] leading-[140%] lg:text-[18px]",
                    contentMuted ? "text-black/40" : "text-black",
                  )}
                >
                  {step.description}
                </p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
