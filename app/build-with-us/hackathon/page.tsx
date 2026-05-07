import type { Metadata } from "next";
import { HackathonView } from "@/features/build-with-us/hackathon-view";

export const metadata: Metadata = {
  title: "Hackathon",
  description:
    "Intensive collaboration, open to everyone — time-boxed build events with teams, mentors, demos, and recognition.",
};

export default function HackathonPage() {
  return <HackathonView />;
}
