import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PastEventDetailView } from "@/features/about/past-event-detail-view";
import {
  getWorkshopEventById,
  PAST_WORKSHOP_EVENTS_WITH_DETAILS,
} from "@/constants/workshops";

export function generateStaticParams() {
  return PAST_WORKSHOP_EVENTS_WITH_DETAILS.map((event) => ({
    eventId: event.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ eventId: string }>;
}): Promise<Metadata> {
  const { eventId } = await params;
  const event = getWorkshopEventById(eventId);
  if (!event || event.status !== "past") {
    return { title: "Event" };
  }
  return {
    title: `${event.title} · Event Details`,
    description:
      event.summary ??
      "Past event details from Renaissance Innovation Labs events and programs.",
  };
}

export default async function PastEventDetailPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const event = getWorkshopEventById(eventId);
  if (!event || event.status !== "past") {
    notFound();
  }

  return <PastEventDetailView event={event} />;
}
