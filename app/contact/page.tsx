import type { Metadata } from "next";
import { ContactView } from "@/features/contact/contact-view";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Renaissance Innovation Labs — questions about programs, partnerships, lab space, or visiting us in Port Harcourt.",
};

export default function ContactPage() {
  return <ContactView />;
}
