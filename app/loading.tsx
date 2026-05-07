import Image from "next/image";

export default function Loading() {
  return (
    <div
      className="flex flex-1 items-center justify-center py-24"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <div className="motion-safe:animate-pulse motion-reduce:animate-none">
        <Image
          src="/logo/blackLogo.svg"
          alt=""
          width={200}
          height={200}
          priority
          unoptimized
          className="h-14 w-auto sm:h-16"
          aria-hidden
        />
      </div>
    </div>
  );
}
