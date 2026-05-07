"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";
import { ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";

const fieldClass =
  "h-[52px] w-full rounded-xl border border-muted-border bg-[#fbfbfb] px-5 text-base text-foreground shadow-none placeholder:text-[#b0b0b0] focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 sm:h-[60px] sm:px-6";

const labelClass = "text-base font-medium leading-tight text-[#848484]";

const REASONS = [
  "Present my project",
  "Attend as a community member",
  "Attend as a mentor",
  "Attend as a partner or guest",
] as const;

export function DemoDaysRegisterForm() {
  const [reason, setReason] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-5 sm:gap-6"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
        <div className="flex flex-col gap-3">
          <label htmlFor="demo-first-name" className={labelClass}>
            First Name
          </label>
          <Input
            id="demo-first-name"
            name="firstName"
            autoComplete="given-name"
            placeholder="Your name"
            className={fieldClass}
            required
          />
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor="demo-last-name" className={labelClass}>
            Last Name
          </label>
          <Input
            id="demo-last-name"
            name="lastName"
            autoComplete="family-name"
            placeholder="Your surname"
            className={fieldClass}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="demo-email" className={labelClass}>
          Email
        </label>
        <Input
          id="demo-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          className={fieldClass}
          required
        />
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="demo-reason" className={labelClass}>
          Reason
        </label>
        <div className="relative">
          <select
            id="demo-reason"
            name="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={cn(
              fieldClass,
              "cursor-pointer appearance-none pr-11 text-left",
              !reason ? "text-[#8f8b8b]" : undefined,
            )}
            required
          >
            <option value="">Select your reason</option>
            {REASONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground/45"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="demo-project" className={labelClass}>
          Tell us about your project (if presenting)
        </label>
        <textarea
          id="demo-project"
          name="project"
          rows={5}
          placeholder="Brief description of what you are building..."
          className={cn(
            fieldClass,
            "min-h-[130px] resize-y py-4 leading-relaxed sm:min-h-[150px]",
          )}
        />
      </div>

      <div className="pt-1">
        <BrandButton type="submit">Register</BrandButton>
      </div>
    </form>
  );
}
