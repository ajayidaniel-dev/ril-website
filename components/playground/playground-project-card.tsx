import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PlaygroundProject } from "@/types/playground-project";

interface PlaygroundProjectCardProps {
  project: PlaygroundProject;
}

export function PlaygroundProjectCard({ project }: PlaygroundProjectCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[32px] bg-muted p-5 sm:p-6">
      <div className="flex min-h-0 flex-1 flex-col rounded-[24px] bg-white p-6 sm:p-8">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-[32px] font-semibold text-white">
          <span aria-hidden>⌘</span>
        </div>
        <h3 className="mt-5 text-xl font-bold leading-tight tracking-[-0.02em] text-[#111111] sm:text-[22px]">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1.5 text-xs font-medium text-black"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <Link
        href={`/innovation/playground/${project.slug}`}
        className="mt-5 inline-flex items-center gap-2 self-start text-base font-semibold text-black transition-opacity hover:opacity-70"
      >
        Enter
        <ArrowRight
          className="h-4 w-4 text-black"
          strokeWidth={2.5}
          aria-hidden
        />
      </Link>
    </article>
  );
}
