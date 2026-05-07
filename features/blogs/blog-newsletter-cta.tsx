import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";

type BlogNewsletterContent = {
  title: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

export function BlogNewsletterCta({ content }: { content: BlogNewsletterContent }) {
  return (
    <section
      id="blog-newsletter"
      className="relative overflow-hidden bg-brand px-4 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18, 104, 197, 0.1) 6px, transparent 6px), linear-gradient(90deg, rgba(18, 104, 197, 0.1) 6px, transparent 3px)",
          backgroundSize: "84px 84px",
        }}
      />
      <Container className="relative z-10 max-w-3xl text-center">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.04em] text-brand-light sm:text-4xl lg:text-5xl">
          {content.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/95 sm:text-lg">
          {content.description}
        </p>
        <div className="mt-8 flex justify-center">
          <BrandButton href={content.ctaHref} variant="white">
            {content.ctaLabel}
          </BrandButton>
        </div>
      </Container>
    </section>
  );
}
