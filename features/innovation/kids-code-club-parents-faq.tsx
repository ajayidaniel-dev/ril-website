"use client";

import { Container } from "@/components/ui/container";
import type { KidsCodeClubParentsFaqContent } from "@/constants/kids-code-club";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface KidsCodeClubParentsFaqProps {
  content: KidsCodeClubParentsFaqContent;
}

export function KidsCodeClubParentsFaq({
  content,
}: KidsCodeClubParentsFaqProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-t border-white/10 bg-[#0d0d0d] py-16 sm:py-20 lg:py-24">
      <Container className="max-w-[1580px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div className="max-w-xl space-y-5 lg:max-w-none">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-transparent px-3 py-2 sm:px-4">
              <span className="h-3 w-3 shrink-0 rounded-full bg-brand" />
              <span className="text-[15px] font-medium text-white">
                {content.pill}
              </span>
            </div>
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-[52px]">
              {content.title}
            </h2>
            <p className="text-base leading-relaxed text-[#a3a3a3] sm:text-lg">
              {content.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {content.items.map((item, idx) => {
              const open = openIndex === idx;
              const panelId = `kcc-faq-panel-${idx}`;
              const buttonId = `kcc-faq-trigger-${idx}`;

              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-[#2a2a2a] bg-[#141414]"
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenIndex((prev) => (prev === idx ? -1 : idx))
                    }
                    className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5"
                  >
                    <span className="text-[17px] font-bold leading-snug text-white sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white"
                      aria-hidden
                    >
                      {open ? (
                        <ChevronUp className="h-5 w-5" strokeWidth={2} />
                      ) : (
                        <ChevronDown className="h-5 w-5" strokeWidth={2} />
                      )}
                    </span>
                  </button>
                  {open ? (
                    <>
                      <div className="mx-4 border-t border-white/10 sm:mx-5" />
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-4 pb-5 pt-4 sm:px-5 sm:pb-6"
                      >
                        <p className="text-[15px] leading-relaxed text-[#a3a3a3] sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
