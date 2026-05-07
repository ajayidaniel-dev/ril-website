"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { SectionLabel } from "@/components/ui/section-label";
import {
  SPONSORSHIP_FORM,
  SPONSORSHIP_PROGRAM_OPTIONS,
  SPONSORSHIP_TYPE_OPTIONS,
} from "@/constants/sponsorship-form";
import { cn } from "@/lib/utils/cn";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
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
import { GithubMarkIcon } from "@/components/icons/github-mark-icon";

/** Lucide does not ship a GitHub mark; use the standard Octocat silhouette. */
function GithubMark({ className }: { className?: string }) {
  return <GithubMarkIcon className={className} />;
}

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

export function SponsorshipFormView() {
  const [sponsorAs, setSponsorAs] = useState<"individual" | "organization">(
    "individual",
  );
  const [program, setProgram] = useState("");
  const [sponsorshipType, setSponsorshipType] = useState("");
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
    const card = section.querySelector("[data-sf-card]");
    if (card) ro.observe(card);
    window.addEventListener("resize", updateBackgroundSplit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateBackgroundSplit);
    };
  }, [updateBackgroundSplit, sponsorAs]);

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
        className="pointer-events-none absolute top-(--sf-split) bottom-0 left-1/2 -z-10 w-screen max-w-none -translate-x-1/2 bg-background"
        style={{ "--sf-split": splitCss } as CSSProperties}
        aria-hidden
      />
      <Container className="relative z-0 max-w-[980px] px-4 text-left sm:px-6">
        <header className="mb-10 text-center">
          <SectionLabel className="border-brand ">
            {SPONSORSHIP_FORM.pill}
          </SectionLabel>
          <h1 className="mx-auto mt-5 max-w-2xl text-[36px] font-bold leading-[1.08] tracking-[-0.04em] text-black sm:text-[48px] lg:text-[56px]">
            {SPONSORSHIP_FORM.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {SPONSORSHIP_FORM.subtitle}
          </p>
        </header>

        <div
          data-sf-card
          className="rounded-2xl border border-[#ebebeb] bg-white p-6 text-left shadow-sm sm:p-8 lg:p-10"
        >
          <Link
            href={SPONSORSHIP_FORM.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center gap-4 rounded-xl border border-[#ebebeb] bg-white p-4 text-left transition-colors hover:bg-[#fafafa]"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#ebebeb] bg-white">
              <GithubMark className="h-7 w-7 text-foreground" />
            </span>
            <div className="min-w-0">
              <p className="font-bold text-foreground">
                {SPONSORSHIP_FORM.githubTitle}
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {SPONSORSHIP_FORM.githubSubtitle}
              </p>
            </div>
          </Link>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center" aria-hidden>
              <span className="h-px w-full bg-[#ebebeb]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {SPONSORSHIP_FORM.dividerLabel}
              </span>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-5 text-left sm:gap-6"
            noValidate
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
              <div className="flex flex-col gap-3">
                <label htmlFor="sf-first" className={labelClass}>
                  First name
                </label>
                <Input
                  id="sf-first"
                  name="firstName"
                  autoComplete="given-name"
                  placeholder="Your name"
                  className={fieldClass}
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <label htmlFor="sf-last" className={labelClass}>
                  Last name
                </label>
                <Input
                  id="sf-last"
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
                I am Sponsoring as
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
                  const selected = sponsorAs === opt.value;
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
                        name="sponsorAs"
                        value={opt.value}
                        checked={selected}
                        onChange={() => {
                          setSponsorAs(opt.value);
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

            <span
              ref={splitRef}
              className="block h-0 w-full shrink-0 overflow-hidden"
              aria-hidden
            />

            {sponsorAs === "organization" ? (
              <div className="flex flex-col gap-3">
                <label htmlFor="sf-org-name" className={labelClass}>
                  Organisation name
                </label>
                <Input
                  id="sf-org-name"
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
              <label htmlFor="sf-email" className={labelClass}>
                Email
              </label>
              <Input
                id="sf-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                className={fieldClass}
                required
              />
            </div>

            <ListboxField
              id="sf-type"
              name="sponsorshipType"
              label="Sponsor type"
              value={sponsorshipType}
              onChange={setSponsorshipType}
              placeholder={SPONSORSHIP_FORM.sponsorshipTypePlaceholder}
              options={SPONSORSHIP_TYPE_OPTIONS}
            />

            <ListboxField
              id="sf-program"
              name="program"
              label="Sponsor program"
              value={program}
              onChange={setProgram}
              placeholder={SPONSORSHIP_FORM.programPlaceholder}
              options={SPONSORSHIP_PROGRAM_OPTIONS}
            />

            <div className="flex flex-col gap-3">
              <label htmlFor="sf-note" className={labelClass}>
                Anything Else You&apos;d Like us to Know?
              </label>
              <textarea
                id="sf-note"
                name="note"
                rows={4}
                placeholder="Specific goals, amount, conditions or questions for our team..."
                className={cn(
                  fieldClass,
                  "min-h-[140px] resize-y py-4 leading-relaxed sm:min-h-[160px]",
                )}
              />
            </div>

            <div className="flex justify-start pt-2">
              <BrandButton type="submit">
                {SPONSORSHIP_FORM.submitLabel}
              </BrandButton>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {SPONSORSHIP_FORM.footerNote}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
