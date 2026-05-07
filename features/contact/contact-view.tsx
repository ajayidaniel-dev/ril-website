"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { SectionLabel } from "@/components/ui/section-label";
import {
  CONTACT_FIND_US,
  CONTACT_FIND_US_ITEMS,
  CONTACT_FORM,
  CONTACT_FORM_ASIDE,
  CONTACT_HERO,
  CONTACT_SUBJECT_OPTIONS,
} from "@/constants/contact";
import { cn } from "@/lib/utils/cn";
import { ChevronDown, Clock, Headphones, Mail, MapPin } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

const labelClass =
  "text-base font-medium leading-tight text-[#5c5c5c] sm:text-[15px]";

/** Soft fills, minimal border — matches contact form reference. */
const fieldClass =
  "h-[52px] w-full rounded-xl border-0 bg-[#f5f5f5] px-5 text-base text-foreground shadow-none placeholder:text-[#9a9a9a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 sm:h-[60px] sm:px-6";

const triggerClass =
  "flex h-[52px] w-full items-center justify-between gap-3 rounded-xl border-0 bg-[#f5f5f5] px-5 text-left text-base shadow-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 sm:h-[60px] sm:px-6";

function ListboxField({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  options,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: readonly string[];
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  return (
    <div ref={rootRef} className="flex flex-col gap-3 text-left">
      <label id={`${id}-label`} htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input type="hidden" name={name} value={value} />
      <div className="relative">
        <button
          id={id}
          type="button"
          className={triggerClass}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={`${id}-label`}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={cn(
              "min-w-0 truncate",
              value ? "font-medium text-foreground" : "text-[#8f8b8b]",
            )}
          >
            {value || placeholder}
          </span>
          <ChevronDown
            aria-hidden
            className={cn(
              "h-5 w-5 shrink-0 text-foreground/45 transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
        {open ? (
          <ul
            id={listId}
            role="listbox"
            className="absolute left-0 right-0 z-30 mt-1 max-h-72 overflow-auto rounded-xl border border-[#ebebeb] bg-white py-1.5 shadow-lg"
          >
            {options.map((opt) => (
              <li key={opt} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={value === opt}
                  className={cn(
                    "mx-1.5 block w-[calc(100%-12px)] rounded-lg px-3 py-2.5 text-left text-base text-foreground transition-colors",
                    value === opt
                      ? "bg-muted font-medium"
                      : "hover:bg-muted/80",
                  )}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                >
                  {opt}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function FindUsIcon({
  id,
}: {
  id: (typeof CONTACT_FIND_US_ITEMS)[number]["id"];
}) {
  const className = "h-5 w-5 text-white";
  switch (id) {
    case "address":
      return <MapPin className={className} aria-hidden />;
    case "email":
      return <Mail className={className} aria-hidden />;
    case "phone":
      return <Headphones className={className} aria-hidden />;
    case "hours":
      return <Clock className={className} aria-hidden />;
    default:
      return null;
  }
}

export function ContactView() {
  const [subject, setSubject] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  const findUsLast = CONTACT_FIND_US_ITEMS.length - 1;

  return (
    <>
      {/* Hero — white */}
      <section className="bg-white pt-[calc(84px+3rem)] pb-16 sm:pb-20 sm:pt-[calc(84px+4rem)] lg:pt-[calc(84px+5rem)]">
        <Container className="max-w-[980px] px-4 text-center sm:px-6">
          <SectionLabel className="border-brand">
            {CONTACT_HERO.pill}
          </SectionLabel>
          <h1 className="mx-auto mt-6 max-w-2xl text-[36px] font-bold leading-[1.08] tracking-[-0.04em] text-black sm:text-[48px] lg:text-[56px]">
            {CONTACT_HERO.titleLine1}
            <br />
            {CONTACT_HERO.titleLine2}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#666666] sm:text-lg">
            {CONTACT_HERO.subtitle}
          </p>
          <div className="mt-10 flex justify-center">
            <BrandButton href={CONTACT_HERO.ctaHref}>
              {CONTACT_HERO.ctaLabel}
            </BrandButton>
          </div>
        </Container>
      </section>

      {/* Split: equal columns — dark aside + form (see contact design ref) */}
      <section
        id="contact-form"
        className="scroll-mt-[calc(84px+1rem)] lg:scroll-mt-[calc(84px+1.5rem)]"
      >
        <div className="grid min-h-0 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#0e0e0d] px-6 py-14 sm:px-10 sm:py-16 lg:px-32 lg:py-20">
            <div
              className={cn(
                "inline-flex w-fit items-center gap-2 rounded-full px-4 py-2",
                "border border-brand bg-transparent",
              )}
            >
              <span
                className="size-3 shrink-0 rounded-full bg-brand"
                aria-hidden
              />
              <span className="text-[15px] font-medium text-white">
                {CONTACT_FORM_ASIDE.pill}
              </span>
            </div>
            <h2 className="mt-6 text-4xl font-bold leading-[1.06] tracking-[-0.04em] max-w-xl text-white sm:text-5xl lg:text-[52px]">
              {CONTACT_FORM_ASIDE.title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
              {CONTACT_FORM_ASIDE.subtitle}
            </p>
          </div>

          <div className="bg-white px-6 py-14 sm:px-10 sm:py-16 lg:flex lg:min-h-[min(720px,85dvh)] lg:flex-col lg:justify-center lg:px-12 lg:py-20 xl:px-16 2xl:px-20">
            <div className="relative mb-10 lg:mb-12">
              <div className="absolute inset-0 flex items-center" aria-hidden>
                <span className="h-px w-full bg-[#ebebeb]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-center text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {CONTACT_FORM.dividerLabel}
                </span>
              </div>
            </div>

            <form
              onSubmit={onSubmit}
              className="flex w-full flex-col gap-5 text-left sm:gap-6"
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
                <div className="flex flex-col gap-3">
                  <label htmlFor="contact-first" className={labelClass}>
                    First Name
                  </label>
                  <Input
                    id="contact-first"
                    name="firstName"
                    autoComplete="given-name"
                    placeholder={CONTACT_FORM.firstNamePlaceholder}
                    className={fieldClass}
                    required
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label htmlFor="contact-last" className={labelClass}>
                    Last Name
                  </label>
                  <Input
                    id="contact-last"
                    name="lastName"
                    autoComplete="family-name"
                    placeholder={CONTACT_FORM.lastNamePlaceholder}
                    className={fieldClass}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="contact-email" className={labelClass}>
                  Email
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={CONTACT_FORM.emailPlaceholder}
                  className={fieldClass}
                  required
                />
              </div>

              <ListboxField
                id="contact-subject"
                name="subject"
                label={CONTACT_FORM.subjectLabel}
                value={subject}
                onChange={setSubject}
                placeholder={CONTACT_FORM.subjectPlaceholder}
                options={CONTACT_SUBJECT_OPTIONS}
              />

              <div className="flex flex-col gap-3">
                <label htmlFor="contact-message" className={labelClass}>
                  {CONTACT_FORM.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder={CONTACT_FORM.messagePlaceholder}
                  className={cn(
                    fieldClass,
                    "min-h-[160px] resize-y py-4 leading-relaxed sm:min-h-[180px]",
                  )}
                  required
                />
              </div>

              <div className="flex justify-start pt-2">
                <BrandButton type="submit">
                  {CONTACT_FORM.submitLabel}
                </BrandButton>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Find us */}
      <section className="border-t border-[#ebebeb] bg-white py-16 sm:py-20 lg:py-24">
        <Container className="px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
            <div className="max-w-lg lg:pt-2">
              <SectionLabel className="border-brand">
                {CONTACT_FIND_US.pill}
              </SectionLabel>
              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[40px]">
                {CONTACT_FIND_US.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {CONTACT_FIND_US.subtitle}
              </p>
            </div>

            <ol className="mx-auto w-full max-w-xl lg:mx-0">
              {CONTACT_FIND_US_ITEMS.map((item, index) => (
                <li key={item.id} className="flex gap-5 sm:gap-6">
                  <div className="flex w-12 shrink-0 flex-col items-center sm:w-14">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-brand text-white shadow-sm sm:h-14 sm:w-14"
                      aria-hidden
                    >
                      <FindUsIcon id={item.id} />
                    </div>
                    {index < findUsLast ? (
                      <div
                        className="mt-3 w-px grow bg-brand/25"
                        style={{ minHeight: "2.5rem" }}
                        aria-hidden
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 pb-10 pt-0.5 sm:pb-12">
                    <p className="text-base font-bold text-foreground">
                      {item.title}
                    </p>
                    {"href" in item && item.href ? (
                      <a
                        href={item.href}
                        className="mt-2 block text-base leading-relaxed text-muted-foreground underline-offset-4 hover:text-brand hover:underline"
                      >
                        {item.body}
                      </a>
                    ) : (
                      <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}
