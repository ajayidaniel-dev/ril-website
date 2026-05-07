import type { Metadata } from "next";
import { MembershipView } from "@/features/build-with-us/membership-view";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "The door is open — community membership for everyone curious about technology and what RIL is building.",
};

export default function MembershipPage() {
  return <MembershipView />;
}
