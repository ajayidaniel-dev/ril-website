import {
  HACKATHON_GALLERY_IMAGES,
  HACKATHON_HERO,
  HACKATHON_REGISTER_CTA,
  HACKATHON_STRUCTURE,
  HACKATHON_WHAT,
  HACKATHON_WHO,
} from "@/constants/hackathon";
import { HackathonGallery } from "@/features/build-with-us/hackathon-gallery";
import { HackathonHero } from "@/features/build-with-us/hackathon-hero";
import { HackathonRegisterCta } from "@/features/build-with-us/hackathon-register-cta";
import { HackathonStructure } from "@/features/build-with-us/hackathon-structure";
import { HackathonWhat } from "@/features/build-with-us/hackathon-what";
import { HackathonWho } from "@/features/build-with-us/hackathon-who";

export function HackathonView() {
  return (
    <>
      <HackathonHero content={HACKATHON_HERO} />
      <HackathonWhat content={HACKATHON_WHAT} />
      <HackathonStructure
        pill={HACKATHON_STRUCTURE.pill}
        title={HACKATHON_STRUCTURE.title}
        steps={HACKATHON_STRUCTURE.steps}
      />
      <HackathonGallery images={HACKATHON_GALLERY_IMAGES} />
      <HackathonWho
        pill={HACKATHON_WHO.pill}
        title={HACKATHON_WHO.title}
        subtitle={HACKATHON_WHO.subtitle}
        steps={HACKATHON_WHO.steps}
      />
      <HackathonRegisterCta content={HACKATHON_REGISTER_CTA} />
    </>
  );
}
