type MissionContent = {
  pill: string;
  heading: string;
  stepNumber: number;
  stepTitle: string;
  stepBody: string;
};

export function LabSpaceMission({ content }: { content: MissionContent }) {
  return (
    <section className="border-b border-muted-border">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#0e0e0d] px-6 py-14 sm:px-10 sm:py-16 lg:px-28 lg:py-20">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2">
            <span
              className="size-3 shrink-0 rounded-full bg-brand"
              aria-hidden
            />
            <span className="text-[15px] font-medium text-white">
              {content.pill}
            </span>
          </div>
          <h2 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-[52px]">
            {content.heading}
          </h2>
        </div>
        <div className="flex  justify-center items-start gap-4 bg-white px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-lg font-semibold text-white">
            {content.stepNumber}
          </div>
          <div>
            <h3 className=" text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
              {content.stepTitle}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
              {content.stepBody}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
