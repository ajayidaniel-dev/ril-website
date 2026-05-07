import {
  MEMBERSHIP_BACKGROUND_OPTIONS,
  MEMBERSHIP_JOIN_PANEL,
} from "@/constants/membership";
import { MembershipJoinForm } from "@/features/build-with-us/membership-join-form";

export function MembershipEnrolSection() {
  return (
    <section
      id="membership-join"
      className="scroll-mt-[calc(84px+1rem)] border-t border-muted-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative overflow-hidden bg-brand px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-16 xl:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(18, 104, 197, 0.18) 3px, transparent 3px), linear-gradient(90deg, rgba(18, 104, 197, 0.18) 3px, transparent 3px)",
              backgroundSize: "56px 56px",
            }}
          />
          <div className="relative z-10 mx-auto flex max-w-lg flex-col gap-6 lg:mx-0">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/70 bg-white/10 px-3 py-2 sm:px-4">
              <span className="h-3 w-3 shrink-0 rounded-full bg-white" />
              <span className="text-[15px] font-medium text-white">
                {MEMBERSHIP_JOIN_PANEL.pill}
              </span>
            </div>
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-[48px] xl:text-[52px]">
              {MEMBERSHIP_JOIN_PANEL.title}
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-white sm:text-xl">
              {MEMBERSHIP_JOIN_PANEL.description}
            </p>
          </div>
        </div>

        <div className="bg-white px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-16">
          <div className="mx-auto max-w-xl lg:mx-0">
            <MembershipJoinForm
              backgroundOptions={MEMBERSHIP_BACKGROUND_OPTIONS}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
