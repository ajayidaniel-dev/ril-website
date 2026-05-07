/** Format workshop schedule line for cards (UTC-safe for ISO strings with Z offset). */
export function formatWorkshopEventWhen(
  startsAt: string,
  endsAt?: string,
): string {
  const start = new Date(startsAt);
  const end = endsAt ? new Date(endsAt) : undefined;

  const dateFmt = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timeFmt = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const datePart = dateFmt.format(start);
  const startTime = timeFmt.format(start);

  if (!end) {
    return `${datePart} · ${startTime}`;
  }

  const endTime = timeFmt.format(end);
  return `${datePart} · ${startTime}–${endTime}`;
}

/** Fallback time row when `timeLabel` is not provided by API */
export function formatWorkshopEventTime(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}
