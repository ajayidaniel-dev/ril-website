import { WorkshopEventsCatalogue } from "@/components/workshop/workshop-events-catalogue";
import { EVENTS_STATS } from "@/constants/events";
import {
  WORKSHOP_EVENTS_CATALOG,
  WORKSHOPS_EVENTS_CATALOG_HEADER,
} from "@/constants/workshops";
import { EventsCtaBanner } from "@/features/about/events-cta-banner";
import { EventsHero } from "@/features/about/events-hero";
import { EventsMission } from "@/features/about/events-mission";
import { StatsBar } from "@/features/home/stats-bar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events & Programs",
  description:
    "Workshops, hackathons, and community events at Renaissance Innovation Labs — open to everyone, built to spark collaboration.",
};

export default function AboutEventsPage() {
  return (
    <>
      <EventsHero />
      <StatsBar stats={EVENTS_STATS} className="bg-background " />
      <EventsMission />
      <WorkshopEventsCatalogue
        sectionId="events-catalogue"
        events={WORKSHOP_EVENTS_CATALOG}
        sectionLabel={WORKSHOPS_EVENTS_CATALOG_HEADER.sectionLabel}
        title={WORKSHOPS_EVENTS_CATALOG_HEADER.title}
        emptyMessage={WORKSHOPS_EVENTS_CATALOG_HEADER.emptyMessage}
      />
      <EventsCtaBanner />
    </>
  );
}
