import { BrandButton } from "@/components/ui/brand-button";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-brand py-24 px-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18, 104, 197, 0.1) 6px, transparent 6px), linear-gradient(90deg, rgba(18, 104, 197, 0.1) 6px, transparent 3px)",
          backgroundSize: "84px 84px",
        }}
      />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <h2 className="text-5xl sm:text-[64px] font-semibold tracking-[-4%] leading-[1.1] text-brand-light">
          Ready to
          <br />
          Build Something Real?
        </h2>
        <p className="text-lg sm:text-xl text-white ">
          The lab is open. Programs are running. The community is here.
        </p>
        <BrandButton href="/contact" variant="white">
          Get in Touch
        </BrandButton>
      </div>
    </section>
  );
}
