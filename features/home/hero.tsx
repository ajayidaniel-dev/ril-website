import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import Image from "next/image";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-background pb-6 pt-[calc(84px+7rem)] sm:pb-8 sm:pt-[calc(84px+7rem)]">
      <Container className="relative flex min-h-[420px] flex-col gap-10 lg:min-h-[520px] lg:flex-row lg:items-center lg:justify-between lg:gap-0">
        <div className="relative z-10 max-w-[520px] space-y-5 lg:pb-16">
          <h1 className="text-[42px] sm:text-6xl lg:text-[72px] font-bold leading-[0.98] tracking-[-4%]">
            <span className="text-brand">Ideas</span>{" "}
            <span className="text-black">Become</span>
            <br />
            <span className="text-black ">Experiments.</span>
          </h1>
          <p className="max-w-[460px] text-[24px] leading-[140%] text-black sm:text-xl">
            Built for thinkers, builders, and communities ready to push
            what&apos;s possible.
          </p>
          <BrandButton href="/build-with-us">Build With Us</BrandButton>
        </div>

        <div className="relative mx-auto flex aspect-7/6 w-full max-w-[560px] shrink-0 items-center lg:absolute lg:right-0 lg:top-0 lg:mx-0 lg:h-full lg:max-w-[560px] lg:aspect-auto">
          <Image
            src="/assets/images/hero-visual.svg"
            alt="3D geometric shapes representing innovation"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-contain"
            priority
          />
        </div>
      </Container>
    </section>
  );
}
