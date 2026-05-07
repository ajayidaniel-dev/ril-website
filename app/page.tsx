import { CtaBanner } from "@/features/home/cta-banner";
import { Ecosystem } from "@/features/home/ecosystem";
import { HomeHero } from "@/features/home/hero";
import { Participation } from "@/features/home/participation";
import { Programs } from "@/features/home/programs";
import { StatsBar } from "@/features/home/stats-bar";
import { Testimonials } from "@/features/home/testimonials";

export default function Home() {
  return (
    <>
      <HomeHero />
      <StatsBar />
      <Programs />
      <Participation />
      <Ecosystem />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
