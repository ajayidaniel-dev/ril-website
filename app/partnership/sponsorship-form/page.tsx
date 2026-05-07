import type { Metadata } from "next";
import { SponsorshipFormView } from "@/features/partnership/sponsorship-form-view";

export const metadata: Metadata = {
  title: "Sponsorship",
  description:
    "Sponsor RIL programs via GitHub Sponsors or send a sponsorship enquiry — fuel the next generation of builders.",
};

export default function SponsorshipFormPage() {
  return <SponsorshipFormView />;
}
