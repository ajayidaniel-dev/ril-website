import { CtaBanner } from "@/features/home/cta-banner";
import {
  LAB_SPACE_AMENITIES,
  LAB_SPACE_HERO,
  LAB_SPACE_MISSION,
  LAB_SPACE_WHY,
} from "@/constants/lab-space";
import { LabSpaceAmenities } from "@/features/build-with-us/lab-space-amenities";
import { LabSpaceHero } from "@/features/build-with-us/lab-space-hero";
import { LabSpaceMission } from "@/features/build-with-us/lab-space-mission";
import { LabSpaceWhy } from "@/features/build-with-us/lab-space-why";

export function LabSpaceView() {
  return (
    <>
      <LabSpaceHero content={LAB_SPACE_HERO} />
      <LabSpaceMission content={LAB_SPACE_MISSION} />
      <LabSpaceWhy
        pill={LAB_SPACE_WHY.pill}
        title={LAB_SPACE_WHY.title}
        cards={LAB_SPACE_WHY.cards}
      />
      <LabSpaceAmenities
        pill={LAB_SPACE_AMENITIES.pill}
        title={LAB_SPACE_AMENITIES.title}
        subtitle={LAB_SPACE_AMENITIES.subtitle}
        items={LAB_SPACE_AMENITIES.items}
      />

      <CtaBanner />
    </>
  );
}
