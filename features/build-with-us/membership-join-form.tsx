"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";
import { ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";

const fieldClass =
  "h-[52px] w-full rounded-xl border border-muted-border bg-[#fbfbfb] px-5 text-base text-foreground shadow-none placeholder:text-[#b0b0b0] focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 sm:h-[60px] sm:px-6";

const labelClass = "text-base font-medium leading-tight text-[#848484]";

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

export function MembershipJoinForm({
  backgroundOptions,
}: {
  backgroundOptions: readonly string[];
}) {
  const [background, setBackground] = useState("");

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
          <label htmlFor="m-first-name" className={labelClass}>
            First name
          </label>
          <Input
            id="m-first-name"
            name="firstName"
            autoComplete="given-name"
            placeholder="Your name"
            className={fieldClass}
            required
          />
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor="m-last-name" className={labelClass}>
            Last name
          </label>
          <Input
            id="m-last-name"
            name="lastName"
            autoComplete="family-name"
            placeholder="Your surname"
            className={fieldClass}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="m-email" className={labelClass}>
          Email
        </label>
        <Input
          id="m-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          className={fieldClass}
          required
        />
      </div>

      <SelectField
        id="m-background"
        name="background"
        label="What do you do?"
        value={background}
        onChange={setBackground}
        placeholder="Select your background"
        options={backgroundOptions}
        required
      />

      <div className="flex flex-col gap-3">
        <label htmlFor="m-why" className={labelClass}>
          What draws you to RIL?
        </label>
        <textarea
          id="m-why"
          name="whyRil"
          rows={4}
          placeholder="Optional — helps us connect you to the right people and programs"
          className={cn(
            fieldClass,
            "min-h-[140px] resize-y py-4 leading-relaxed sm:min-h-[160px]",
          )}
        />
      </div>

      <div className="pt-2">
        <BrandButton type="submit">Join the Community</BrandButton>
      </div>
    </form>
  );
}
