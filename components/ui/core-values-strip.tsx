"use client";

import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import { useEffect, useState } from "react";

export interface CoreValueItem {
  title: string;
  subtitle: string;
  image: string;
}

interface CoreValuesStripProps {
  items: CoreValueItem[];
  intervalMs?: number;
  className?: string;
}

export function CoreValuesStrip({
  items,
  intervalMs = 5000,
  className,
}: CoreValuesStripProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);

    return () => {
      window.clearInterval(timer);
    };
  }, [intervalMs, items.length]);

  return (
    <div className={cn("flex gap-4 overflow-x-auto pb-2", className)}>
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;

        return (
          <button
            key={`${item.title}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "relative h-[300px] shrink-0 overflow-hidden rounded-3xl transition-all duration-500 sm:h-[360px]",
              isActive ? "w-[300px] sm:w-[360px]" : "w-[100px] sm:w-[110px]",
            )}
            aria-label={`Show value: ${item.title}`}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className={cn(
                "transition-all duration-500",
                isActive
                  ? "object-cover object-center"
                  : "object-cover object-center scale-110",
              )}
            />
            <div
              className={cn(
                "absolute inset-0 transition-all duration-500",
                isActive
                  ? "bg-linear-to-t from-black/90 via-black/40 to-transparent"
                  : "bg-linear-to-t from-black/80 via-black/20 to-transparent",
              )}
            />

            <div
              className={cn(
                "absolute bottom-6 left-6 right-6 text-left text-white transition-all duration-300",
                isActive
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-4 opacity-0",
              )}
            >
              <p className="text-2xl font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-white/80">{item.subtitle}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
