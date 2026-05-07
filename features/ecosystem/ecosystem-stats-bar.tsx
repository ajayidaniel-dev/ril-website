import { ECOSYSTEM_STATS } from "@/constants/ecosystem";
import { StatsBar } from "@/features/home/stats-bar";

/** Same layout as the home stats strip; ecosystem-specific numbers and labels. */
export function EcosystemStatsBar() {
  return <StatsBar stats={ECOSYSTEM_STATS} className="bg-white" />;
}
