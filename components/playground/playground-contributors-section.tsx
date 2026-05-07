import { Container } from "@/components/ui/container";
import {
  PLAYGROUND_CONTRIBUTORS_ROW_BOTTOM,
  PLAYGROUND_CONTRIBUTORS_ROW_TOP,
  PLAYGROUND_CONTRIBUTORS_SECTION,
} from "@/constants/playground";

interface Contributor {
  name: string;
  role: string;
}

/** Repeat the same sequence so translateX(-50%) loops without a visible seam */
const MARQUEE_SEQUENCE_COPIES = 6;

function buildMarqueeTrack(items: readonly Contributor[]): Contributor[] {
  return Array.from({ length: MARQUEE_SEQUENCE_COPIES }, () => [...items]).flat();
}

function ContributorCard({ name, role }: Contributor) {
  return (
    <div className="shrink-0 rounded-2xl border border-white/8 bg-[#141414] px-6 py-4 sm:min-w-[240px] sm:px-7 sm:py-5">
      <p className="font-bold leading-snug text-white">{name}</p>
      <p className="mt-1 text-sm leading-snug text-[#a1a1aa]">{role}</p>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  bleedPaddingStart,
}: {
  items: readonly Contributor[];
  direction: "left" | "right";
  /** Visual stagger between rows — padding only (does not fight marquee transform). */
  bleedPaddingStart?: string;
}) {
  const track = buildMarqueeTrack(items);
  const animationClass =
    direction === "left"
      ? "playground-marquee-track-left"
      : "playground-marquee-track-right";

  return (
    <div
      className={`relative w-full overflow-x-clip ${bleedPaddingStart ?? ""}`}
    >
      <div className={`flex w-max gap-4 ${animationClass}`}>
        {track.map((c, i) => (
          <ContributorCard
            key={`${direction}-${c.name}-${i}`}
            name={c.name}
            role={c.role}
          />
        ))}
      </div>
    </div>
  );
}

export function PlaygroundContributorsSection() {
  const top = PLAYGROUND_CONTRIBUTORS_ROW_TOP;
  const bottom = PLAYGROUND_CONTRIBUTORS_ROW_BOTTOM;

  return (
    <section className="border-t border-white/10 bg-[#0a0a0a] py-16 sm:py-20 lg:py-24">
      <Container className="max-w-[1280px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 lg:gap-x-16">
          <div className="space-y-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-3 py-2 sm:px-4">
              <span className="h-3 w-3 shrink-0 rounded-full bg-brand" />
              <span className="text-[15px] font-medium text-white">
                {PLAYGROUND_CONTRIBUTORS_SECTION.pill}
              </span>
            </div>
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-[52px]">
              {PLAYGROUND_CONTRIBUTORS_SECTION.titleLines[0]}
              <br />
              {PLAYGROUND_CONTRIBUTORS_SECTION.titleLines[1]}
            </h2>
          </div>
          <div className="flex items-start lg:pt-12">
            <p className="max-w-xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
              {PLAYGROUND_CONTRIBUTORS_SECTION.description}
            </p>
          </div>
        </div>
      </Container>

      {/* Full-viewport-width marquees — outside Container */}
      <div className="mt-14 w-full space-y-6 overflow-x-clip sm:mt-16">
        <MarqueeRow items={top} direction="right" />
        <MarqueeRow
          items={bottom}
          direction="left"
          bleedPaddingStart="lg:pl-16 xl:pl-24"
        />
      </div>
    </section>
  );
}
