import { PARTNERSHIP_STATS } from "@/constants/partnership";
import { StatsBar } from "@/features/home/stats-bar";

export function PartnershipStatsBar() {
  return <StatsBar stats={PARTNERSHIP_STATS} className="bg-background mt-10" />;
}
