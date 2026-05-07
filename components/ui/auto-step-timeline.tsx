"use client";

import { useEffect, useState } from "react";
import { StepTimeline, type StepTimelineItem } from "@/components/ui/step-timeline";

interface AutoStepTimelineProps {
  steps: StepTimelineItem[];
  intervalMs?: number;
  className?: string;
}

export function AutoStepTimeline({
  steps,
  intervalMs = 3500,
  className,
}: AutoStepTimelineProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    if (steps.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % steps.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [steps.length, intervalMs]);

  return (
    <StepTimeline
      steps={steps}
      activeStepIndex={activeStepIndex}
      activationMode="single"
      className={className}
    />
  );
}
