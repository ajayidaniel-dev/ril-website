import type { Metadata } from "next";
import { LabSpaceView } from "@/features/build-with-us/lab-space-view";

export const metadata: Metadata = {
  title: "Lab Space",
  description:
    "A physical workspace built for building — power, bandwidth, community, and quiet space to do serious work.",
};

export default function LabSpacePage() {
  return <LabSpaceView />;
}
