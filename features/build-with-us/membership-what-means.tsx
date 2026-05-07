type MembershipWhatMeansContent = {
  pill: string;
  heading: string;
  lead: string;
  paragraphs: readonly string[];
};

export function MembershipWhatMeans({
  content,
}: {
  content: MembershipWhatMeansContent;
}) {
  return (
    <section className="border-b border-muted-border">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#0e0e0d] px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/60 bg-white/5 px-4 py-2">
            <span className="size-3 shrink-0 rounded-full bg-brand" aria-hidden />
            <span className="text-[15px] font-medium text-white">
              {content.pill}
            </span>
          </div>
          <h2 className="mt-6 text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-white sm:text-5xl lg:text-[52px]">
            {content.heading}
          </h2>
        </div>
        <div className="flex flex-col justify-center gap-6 bg-white px-6 py-14 sm:px-10 sm:py-16 lg:gap-7 lg:px-14 lg:py-20">
          <p className="max-w-xl text-lg font-bold leading-snug text-foreground sm:text-xl">
            {content.lead}
          </p>
          {content.paragraphs.map((p, i) => (
            <p
              key={i}
              className="max-w-xl text-base leading-relaxed text-foreground sm:text-lg"
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
