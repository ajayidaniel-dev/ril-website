"use client";

import { cn } from "@/lib/utils/cn";
import { useEffect, useRef, useState } from "react";

export interface ProgramStepItem {
  title: string;
  description: string;
}

interface ProgramStepsPanelProps {
  items: ProgramStepItem[];
  intervalMs?: number;
  autoRotate?: boolean;
  /**
   * When true, the highlighted card follows the row in view while scrolling
   * (same idea as `StepTimeline` + Lab Space amenities). Disables auto-rotate.
   */
  syncActiveOnScroll?: boolean;
  className?: string;
}

export function ProgramStepsPanel({
  items,
  intervalMs = 6000,
  autoRotate = true,
  syncActiveOnScroll = false,
  className,
}: ProgramStepsPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollMode = Boolean(syncActiveOnScroll) && items.length > 0;
  const itemWatchKey = items
    .map((it) => `${it.title}:${it.description}`)
    .join("|");

  useEffect(() => {
    if (scrollMode || !autoRotate || items.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [autoRotate, intervalMs, items.length, scrollMode]);

  useEffect(() => {
    if (!scrollMode) return;

    const observers: IntersectionObserver[] = [];
    const opts: IntersectionObserverInit = {
      root: null,
      rootMargin: "-42% 0px -42% 0px",
      threshold: 0,
    };

    items.forEach((_, i) => {
      const el = rowRefs.current[i];
      if (!el) return;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) setActiveIndex(i);
      }, opts);
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- itemWatchKey tracks items content
  }, [scrollMode, itemWatchKey]);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;

        return (
          <div
            key={`${item.title}-${idx}`}
            ref={(el) => {
              if (scrollMode) rowRefs.current[idx] = el;
            }}
            className="w-full"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "grid w-full grid-cols-[88px_1fr] overflow-hidden rounded-2xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:grid-cols-[118px_1fr]",
                isActive ? "border-brand" : "border-muted-border",
              )}
            >
            <div
              className={cn(
                "flex items-center justify-center px-3 py-5 sm:px-4 sm:py-6",
                isActive ? "bg-brand" : "bg-[#F2F2F2]",
              )}
            >
              <span
                className={cn(
                  "text-[28px] font-semibold leading-none tracking-[-0.03em] sm:text-[32px]",
                  isActive ? "text-white" : "text-[#DEDDDD]",
                )}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="bg-white px-4 py-4 text-left sm:px-5">
              <p className="text-[17px] font-bold leading-tight text-black sm:text-[20px]">
                {item.title}
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
                {item.description}
              </p>
            </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}
