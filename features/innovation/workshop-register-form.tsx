"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";
import { ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";

const fieldClass =
  "h-[52px] w-full rounded-xl border border-muted-border bg-[#fbfbfb] px-5 text-base text-foreground shadow-none placeholder:text-[#b0b0b0] focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 sm:h-[60px] sm:px-6";

const labelClass = "text-base font-medium leading-tight text-[#848484]";

export interface WorkshopOption {
  id: string;
  title: string;
}

interface WorkshopRegisterFormProps {
  /** Pass `[]` when schedule is empty — dropdown hides optional workshop field */
  workshopOptions: WorkshopOption[];
}

export function WorkshopRegisterForm({
  workshopOptions,
}: WorkshopRegisterFormProps) {
  const [workshopId, setWorkshopId] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  const showWorkshopSelect = workshopOptions.length > 0;

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-5 sm:gap-6"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
        <div className="flex flex-col gap-3">
          <label htmlFor="ws-first-name" className={labelClass}>
            First Name
          </label>
          <Input
            id="ws-first-name"
            name="firstName"
            autoComplete="given-name"
            placeholder="Your name"
            className={fieldClass}
            required
          />
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor="ws-last-name" className={labelClass}>
            Last Name
          </label>
          <Input
            id="ws-last-name"
            name="lastName"
            autoComplete="family-name"
            placeholder="Your surname"
            className={fieldClass}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="ws-email" className={labelClass}>
          Email
        </label>
        <Input
          id="ws-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          className={fieldClass}
          required
        />
      </div>

      {showWorkshopSelect ? (
        <div className="flex flex-col gap-3">
          <label htmlFor="ws-workshop" className={labelClass}>
            Preferred workshop (optional)
          </label>
          <div className="relative">
            <select
              id="ws-workshop"
              name="workshopId"
              value={workshopId}
              onChange={(e) => setWorkshopId(e.target.value)}
              className={cn(
                fieldClass,
                "cursor-pointer appearance-none pr-11 text-left",
                !workshopId ? "text-[#8f8b8b]" : undefined,
              )}
            >
              <option value="">No preference yet</option>
              {workshopOptions.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.title}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground/45"
            />
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3">
        <label htmlFor="ws-notes" className={labelClass}>
          Anything we should know?
        </label>
        <textarea
          id="ws-notes"
          name="notes"
          rows={4}
          placeholder="Skill level, goals, or accessibility needs…"
          className={cn(
            fieldClass,
            "min-h-[120px] resize-y py-4 leading-relaxed sm:min-h-[140px]",
          )}
        />
      </div>

      <div className="pt-1">
        <BrandButton type="submit">Send interest</BrandButton>
      </div>
    </form>
  );
}
