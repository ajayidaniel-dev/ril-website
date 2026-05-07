"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { SectionLabel } from "@/components/ui/section-label";
import {
  PARTNERSHIP_ENQUIRY_COMMITMENT_OPTIONS,
  PARTNERSHIP_ENQUIRY_FORM,
  PARTNERSHIP_ENQUIRY_PROGRAM_OPTIONS,
  PARTNERSHIP_ENQUIRY_TYPE_OPTIONS,
} from "@/constants/partnership-enquiry";
import { cn } from "@/lib/utils/cn";
import { ChevronDown } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";

const triggerClass =
  "flex h-[52px] w-full items-center justify-between gap-3 rounded-xl border border-[#ebebeb] bg-white px-5 text-left text-base shadow-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 sm:h-[60px] sm:px-6";

const labelClass = "text-base font-medium leading-tight text-[#848484]";

const fieldClass =
  "h-[52px] w-full rounded-xl border border-[#ebebeb] bg-[#fbfbfb] px-5 text-base text-foreground shadow-none placeholder:text-[#b0b0b0] focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 sm:h-[60px] sm:px-6";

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

export function PartnershipEnquiryView() {
  const [enquireAs, setEnquireAs] = useState<"individual" | "organization">(
    "individual",
  );
  const [program, setProgram] = useState("");
  const [partnershipType, setPartnershipType] = useState("");
  const [commitmentType, setCommitmentType] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [splitY, setSplitY] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const splitRef = useRef<HTMLSpanElement>(null);

  const updateBackgroundSplit = useCallback(() => {
    const section = sectionRef.current;
    const split = splitRef.current;
    if (!section || !split) return;
    const sectionRect = section.getBoundingClientRect();
    const paddingEdgeTop = sectionRect.top + section.clientTop;
    const y = Math.round(split.getBoundingClientRect().top - paddingEdgeTop);
    setSplitY(Math.max(0, y));
  }, []);

  useLayoutEffect(() => {
    updateBackgroundSplit();
    const section = sectionRef.current;
    const split = splitRef.current;
    if (!section || !split) return;
    const ro = new ResizeObserver(() => updateBackgroundSplit());
    ro.observe(section);
    ro.observe(split);
    const card = section.querySelector("[data-pe-card]");
    if (card) ro.observe(card);
    window.addEventListener("resize", updateBackgroundSplit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateBackgroundSplit);
    };
  }, [updateBackgroundSplit, enquireAs]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  const splitCss =
    splitY != null ? `${splitY}px` : "clamp(240px, 42dvh, 520px)";

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-dvh pb-12 pt-[calc(84px+3rem)] sm:pb-16 sm:pt-[calc(84px+4rem)] lg:pb-20 lg:pt-[calc(84px+5rem)]"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 w-screen max-w-none -translate-x-1/2 bg-[#E8F2FC]"
        style={{ height: splitCss }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-(--pe-split) bottom-0 left-1/2 -z-10 w-screen max-w-none -translate-x-1/2 bg-background"
        style={{ "--pe-split": splitCss } as CSSProperties}
        aria-hidden
      />
      <Container className="relative z-0 max-w-[980px] px-4 text-left sm:px-6">
        <header className="mb-10 text-center">
          <SectionLabel className="border-brand">
            {PARTNERSHIP_ENQUIRY_FORM.pill}
          </SectionLabel>
          <h1 className="mx-auto mt-5 max-w-2xl text-[36px] font-bold leading-[1.08] tracking-[-0.04em] text-black sm:text-[48px] lg:text-[56px]">
            {PARTNERSHIP_ENQUIRY_FORM.titleLine1}
            <br />
            {PARTNERSHIP_ENQUIRY_FORM.titleLine2}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {PARTNERSHIP_ENQUIRY_FORM.subtitle}
          </p>
        </header>

        <div
          data-pe-card
          className="rounded-2xl border border-[#ebebeb] bg-white p-6 text-left shadow-sm sm:p-8 lg:p-10"
        >
          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-5 text-left sm:gap-6"
            noValidate
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
              <div className="flex flex-col gap-3">
                <label htmlFor="pe-first" className={labelClass}>
                  First Name
                </label>
                <Input
                  id="pe-first"
                  name="firstName"
                  autoComplete="given-name"
                  placeholder="Your name"
                  className={fieldClass}
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <label htmlFor="pe-last" className={labelClass}>
                  Last Name
                </label>
                <Input
                  id="pe-last"
                  name="lastName"
                  autoComplete="family-name"
                  placeholder="Your surname"
                  className={fieldClass}
                  required
                />
              </div>
            </div>

            <fieldset className="min-w-0 border-0 p-0 text-left">
              <legend className={cn(labelClass, "mb-3 block w-full")}>
                I am Enquiring as
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(
                  [
                    { value: "individual" as const, label: "An Individual" },
                    {
                      value: "organization" as const,
                      label: "An Organization",
                    },
                  ] as const
                ).map((opt) => {
                  const selected = enquireAs === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 transition-colors sm:py-5",
                        selected
                          ? "border-brand bg-brand-surface/50 ring-1 ring-brand/25"
                          : "border-[#ebebeb] bg-[#fbfbfb] hover:border-muted-foreground/30",
                      )}
                    >
                      <input
                        type="radio"
                        name="enquireAs"
                        value={opt.value}
                        checked={selected}
                        onChange={() => {
                          setEnquireAs(opt.value);
                          if (opt.value === "individual") {
                            setOrganizationName("");
                          }
                        }}
                        className="h-4 w-4 shrink-0 accent-brand"
                      />
                      <span className="text-base font-semibold text-foreground">
                        {opt.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {enquireAs === "organization" ? (
              <div className="flex flex-col gap-3">
                <label htmlFor="pe-org-name" className={labelClass}>
                  Organisation name
                </label>
                <Input
                  id="pe-org-name"
                  name="organizationName"
                  autoComplete="organization"
                  placeholder="Your organisation name"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  className={fieldClass}
                  required
                />
              </div>
            ) : null}

            <div className="flex flex-col gap-3">
              <label htmlFor="pe-email" className={labelClass}>
                Email
              </label>
              <Input
                id="pe-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                className={fieldClass}
                required
              />
            </div>

            <span
              ref={splitRef}
              className="block h-0 w-full shrink-0 overflow-hidden"
              aria-hidden
            />

            <ListboxField
              id="pe-program"
              name="program"
              label="Program You'd Like to Engage with"
              value={program}
              onChange={setProgram}
              placeholder={PARTNERSHIP_ENQUIRY_FORM.programPlaceholder}
              options={PARTNERSHIP_ENQUIRY_PROGRAM_OPTIONS}
            />

            <ListboxField
              id="pe-partnership-type"
              name="partnershipType"
              label="How do You Want to Come in?"
              value={partnershipType}
              onChange={setPartnershipType}
              placeholder={PARTNERSHIP_ENQUIRY_FORM.partnershipTypePlaceholder}
              options={PARTNERSHIP_ENQUIRY_TYPE_OPTIONS}
            />

            <ListboxField
              id="pe-commitment"
              name="commitmentType"
              label="Commitment Type"
              value={commitmentType}
              onChange={setCommitmentType}
              placeholder={PARTNERSHIP_ENQUIRY_FORM.commitmentPlaceholder}
              options={PARTNERSHIP_ENQUIRY_COMMITMENT_OPTIONS}
            />

            <div className="flex flex-col gap-3">
              <label htmlFor="pe-benefits" className={labelClass}>
                {PARTNERSHIP_ENQUIRY_FORM.benefitsLabel}
              </label>
              <textarea
                id="pe-benefits"
                name="benefitsExpected"
                rows={4}
                placeholder={PARTNERSHIP_ENQUIRY_FORM.benefitsPlaceholder}
                className={cn(
                  fieldClass,
                  "min-h-[140px] resize-y py-4 leading-relaxed sm:min-h-[160px]",
                )}
              />
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="pe-note" className={labelClass}>
                {PARTNERSHIP_ENQUIRY_FORM.noteLabel}
              </label>
              <textarea
                id="pe-note"
                name="note"
                rows={4}
                placeholder={PARTNERSHIP_ENQUIRY_FORM.notePlaceholder}
                className={cn(
                  fieldClass,
                  "min-h-[140px] resize-y py-4 leading-relaxed sm:min-h-[160px]",
                )}
              />
            </div>

            <div className="flex justify-start pt-2">
              <BrandButton type="submit">
                {PARTNERSHIP_ENQUIRY_FORM.submitLabel}
              </BrandButton>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {PARTNERSHIP_ENQUIRY_FORM.footerNote}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
