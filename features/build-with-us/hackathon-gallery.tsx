import Image from "next/image";

const MARQUEE_COPIES = 4;

type HackathonGalleryProps = {
  images: readonly string[];
};

export function HackathonGallery({ images }: HackathonGalleryProps) {
  const track = Array.from({ length: MARQUEE_COPIES }, () => [
    ...images,
  ]).flat();

  return (
    <section className="border-b border-muted-border bg-background py-10 sm:py-12 lg:py-14">
      <div className="relative w-full overflow-x-clip">
        <div className="flex w-max gap-4 px-4 playground-marquee-track-left sm:gap-5 sm:px-6">
          {track.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative aspect-3/4 w-[300px] shrink-0 overflow-hidden rounded-3xl bg-muted sm:w-[390px] md:w-[400px]"
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover object-center"
                sizes="260px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
