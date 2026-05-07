import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin } from "lucide-react";
import type { WorkshopEvent } from "@/types/workshop-event";
import { cn } from "@/lib/utils/cn";
import {
  formatWorkshopEventWhen,
  formatWorkshopEventTime,
} from "@/lib/format-workshop-event";

const DEFAULT_CATEGORY = "Workshop Series";

const metaIconFrame =
  "flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-[#EBEBEB] p-1";
const metaIconClass = "h-5 w-5 shrink-0 text-[#9B9B9B]";

interface WorkshopEventListingCardProps {
  event: WorkshopEvent;
  className?: string;
}

export function WorkshopEventListingCard({
  event,
  className,
}: WorkshopEventListingCardProps) {
  const isPast = event.status === "past";
  const category = event.categoryLabel ?? DEFAULT_CATEGORY;
  const dateLine =
    event.dateLabel ?? formatWorkshopEventWhen(event.startsAt, event.endsAt);
  const timeLine = event.timeLabel ?? formatWorkshopEventTime(event.startsAt);
  const locationLine = event.location ?? "Location TBA";
  const href = event.href ?? undefined;

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border border-muted-border bg-card shadow-[0_1px_0_rgba(0,0,0,0.04)]",
        className,
      )}
    >
      <div className="p-3">
        <div className="relative aspect-16/10 overflow-hidden rounded-xl bg-muted">
          <Image
            src={event.imageSrc}
            alt={event.imageAlt}
            fill
            className={cn("object-cover", isPast && "saturate-[0.92]")}
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
          />
          <span
            className={cn(
              "absolute right-2.5 top-2.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm",
              isPast ? "bg-white text-red-600" : "bg-white text-brand",
            )}
          >
            {isPast ? "Past" : "Upcoming"}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 px-5 pb-5 pt-0 sm:px-6 sm:pb-6">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-muted-border bg-[#fafafa] px-3 py-1.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-brand" />
          <span className="text-xs font-medium text-foreground">
            {category}
          </span>
        </div>

        <h3 className="text-lg font-semibold leading-snug tracking-[-0.03em] text-foreground sm:text-xl">
          {event.title}
        </h3>

        <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
          <li className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className={metaIconFrame}>
                <Calendar className={metaIconClass} aria-hidden />
              </div>
              <span>{dateLine}</span>
            </div>
            <div className="flex min-w-0 items-center gap-2">
              <div className={metaIconFrame}>
                <Clock className={metaIconClass} aria-hidden />
              </div>
              <span>{timeLine}</span>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className={metaIconFrame}>
              <MapPin className={metaIconClass} aria-hidden />
            </div>
            <span className="pt-1 leading-relaxed">{locationLine}</span>
          </li>
        </ul>

        <div className="mt-auto pt-2">
          {href ? (
            href.startsWith("http://") || href.startsWith("https://") ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center rounded-xl bg-brand py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                See Event Details
              </a>
            ) : (
              <Link
                href={href}
                className="flex w-full items-center justify-center rounded-xl bg-brand py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                See Event Details
              </Link>
            )
          ) : (
            <span className="flex w-full cursor-not-allowed items-center justify-center rounded-xl bg-muted py-3.5 text-center text-base font-semibold text-muted-foreground">
              Details soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
