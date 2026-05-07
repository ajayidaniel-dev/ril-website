"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";
import { ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";

const fieldClass =
  "h-[52px] w-full rounded-xl border border-muted-border bg-[#fbfbfb] px-5 text-base text-foreground shadow-none placeholder:text-[#b0b0b0] focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 sm:h-[60px] sm:px-6";

const labelClass = "text-base font-medium leading-tight text-[#848484]";

const CHILD_AGE_OPTIONS = [
  "8 - 10 years",
  "11 - 13 years",
  "14 - 16 years",
] as const;

const PRIOR_EXPERIENCE_OPTIONS = [
  "Beginner: Little to no prior experience",
  "Some experience: Has tried something before",
  "Intermediate: Has built or completed something",
] as const;

const LEARNING_PATH_OPTIONS = [
  "Product Design",
  "Web Development",
  "Graphic Design",
  "App Development",
  "Robotics",
] as const;

function SelectField({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  options,
  required,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: readonly string[];
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            fieldClass,
            "cursor-pointer appearance-none pr-11 text-left",
            !value ? "text-[#8f8b8b]" : undefined,
          )}
          required={required}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground/45"
        />
      </div>
    </div>
  );
}

export function KidsCodeClubEnrolForm() {
  const [childAge, setChildAge] = useState("");
  const [priorExperience, setPriorExperience] = useState("");
  const [learningPath, setLearningPath] = useState("");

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
          <label htmlFor="kcc-guardian-name" className={labelClass}>
            Parent / Guardian name
          </label>
          <Input
            id="kcc-guardian-name"
            name="guardianName"
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
            required
          />
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor="kcc-phone" className={labelClass}>
            Phone number
          </label>
          <Input
            id="kcc-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(+234)"
            className={fieldClass}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="kcc-email" className={labelClass}>
          Email
        </label>
        <Input
          id="kcc-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          className={fieldClass}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
        <div className="flex flex-col gap-3">
          <label htmlFor="kcc-child-name" className={labelClass}>
            Child&apos;s name
          </label>
          <Input
            id="kcc-child-name"
            name="childName"
            autoComplete="off"
            placeholder="Your name"
            className={fieldClass}
            required
          />
        </div>
        <SelectField
          id="kcc-child-age"
          name="childAge"
          label="Child's Age"
          value={childAge}
          onChange={setChildAge}
          placeholder="Select age"
          options={CHILD_AGE_OPTIONS}
          required
        />
      </div>

      <SelectField
        id="kcc-prior-experience"
        name="priorExperience"
        label="Child's Prior Experience"
        value={priorExperience}
        onChange={setPriorExperience}
        placeholder="Select level"
        options={PRIOR_EXPERIENCE_OPTIONS}
        required
      />

      <SelectField
        id="kcc-learning-path"
        name="learningPath"
        label="Preferred Learning Path"
        value={learningPath}
        onChange={setLearningPath}
        placeholder="Select path"
        options={LEARNING_PATH_OPTIONS}
        required
      />

      <div className="flex flex-col gap-3">
        <label htmlFor="kcc-notes" className={labelClass}>
          Anything else we should know?
        </label>
        <textarea
          id="kcc-notes"
          name="notes"
          rows={4}
          placeholder="Optional: learning needs, questions, anything relevant..."
          className={cn(
            fieldClass,
            "min-h-[120px] resize-y py-4 leading-relaxed sm:min-h-[140px]",
          )}
        />
      </div>

      <div className="pt-1">
        <BrandButton type="submit">Submit Enrolment</BrandButton>
      </div>
    </form>
  );
}
