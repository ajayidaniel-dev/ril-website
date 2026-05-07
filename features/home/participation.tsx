"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { StepTimeline } from "@/components/ui/step-timeline";
import { useEffect, useState } from "react";

const STEP_INTERVAL_MS = 8500;

const steps = [
  {
    number: 1,
    title: "Memberships",
    description:
      "The starting point. Open to everyone. Access programs, workshops, and the RIL community with no prerequisites.",
  },
  {
    number: 2,
    title: "Lab Space Access",
    description:
      "Work from our physical innovation lab in Port Harcourt. Equipment, mentorship, and a focused environment built for building.",
  },
  {
    number: 3,
    title: "Hackathons",
    description:
      "Time-boxed build sprints open to all skill levels. The fastest way to experience what building at RIL actually feels like.",
  },
];

export function Participation() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % steps.length);
    }, STEP_INTERVAL_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section className="py-20 bg-background">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left */}
          <div className="space-y-4 lg:max-w-[480px]">
            <SectionLabel>Participate</SectionLabel>
            <h2 className="text-[36px] sm:text-5xl lg:text-[64px] font-semibold tracking-[-4%]  text-black ">
              Multiple ways in
            </h2>
            <p className="text-[18px] leading-[140%] text-black">
              RIL isn&apos;t a course you complete, it&apos;s a lab you belong
              to. Choose how you engage based on what you&apos;re building and
              where you are in your journey.
            </p>
            <BrandButton href="/build-with-us">Join the Lab</BrandButton>
          </div>

          {/* Right: numbered steps */}
          <div className="flex-1">
            <StepTimeline steps={steps} activeStepIndex={activeStepIndex} />
          </div>
        </div>
      </Container>
    </section>
  );
}
