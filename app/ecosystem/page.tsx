import type { Metadata } from "next";
import { EcosystemView } from "@/features/ecosystem/ecosystem-view";

export const metadata: Metadata = {
  title: "Ecosystem",
  description:
    "The lab is just the beginning — community, pipeline, and talent development at Renaissance Innovation Labs.",
};

export default function EcosystemPage() {
  return <EcosystemView />;
}
