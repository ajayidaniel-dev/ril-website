import type { Metadata } from "next";
import { PartnershipView } from "@/features/partnership/partnership-view";

export const metadata: Metadata = {
  title: "Partnership",
  description:
    "Partner with Renaissance Innovation Labs — sponsorship, programs, and flexible ways to grow with our ecosystem.",
};

export default function PartnershipPage() {
  return <PartnershipView />;
}
