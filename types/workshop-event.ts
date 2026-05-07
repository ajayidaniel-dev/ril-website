/**
 * Workshop listings — shape matches a typical CMS/API payload so you can
 * replace constants with `await fetch(...).json()` and pass arrays through unchanged.
 */
export type WorkshopEventStatus = "upcoming" | "past";

export interface WorkshopEvent {
  id: string;
  title: string;
  /** Short description — optional in list cards when API omits it */
  summary?: string;
  /** ISO 8601 — sorting + fallback when display labels omitted */
  startsAt: string;
  endsAt?: string;
  location?: string;
  /** Human date line from CMS e.g. "30th - 31st Jan. 2026" */
  dateLabel?: string;
  /** e.g. "10:00am" */
  timeLabel?: string;
  /** Row under title e.g. "Workshop Series" */
  categoryLabel?: string;
  /** Public path e.g. `/assets/...` or absolute URL from API */
  imageSrc: string;
  imageAlt: string;
  status: WorkshopEventStatus;
  /** Detail / registration URL */
  href?: string | null;
  /** Optional CTA override on legacy cards */
  ctaLabel?: string | null;
}
