import type { Metadata } from "next";
import { PartnershipEnquiryView } from "@/features/partnership/partnership-enquiry-view";

export const metadata: Metadata = {
  title: "Partnership Enquiry",
  description:
    "Partner with RIL and open doors for the next generation of builders — tell us how you'd like to collaborate.",
};

export default function PartnershipEnquiryPage() {
  return <PartnershipEnquiryView />;
}
