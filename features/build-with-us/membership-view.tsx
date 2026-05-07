import {
  MEMBERSHIP_GALLERY_IMAGES,
  MEMBERSHIP_HERO,
  MEMBERSHIP_HOW,
  MEMBERSHIP_WHAT_MEANS,
  MEMBERSHIP_WHAT_YOU_GET,
} from "@/constants/membership";
import { HackathonGallery } from "@/features/build-with-us/hackathon-gallery";
import { MembershipEnrolSection } from "@/features/build-with-us/membership-enrol-section";
import { MembershipHero } from "@/features/build-with-us/membership-hero";
import { MembershipHowItWorks } from "@/features/build-with-us/membership-how-it-works";
import { MembershipWhatMeans } from "@/features/build-with-us/membership-what-means";
import { MembershipWhatYouGet } from "@/features/build-with-us/membership-what-you-get";

export function MembershipView() {
  return (
    <>
      <MembershipHero content={MEMBERSHIP_HERO} />
      <MembershipWhatMeans content={MEMBERSHIP_WHAT_MEANS} />
      <MembershipWhatYouGet
        pill={MEMBERSHIP_WHAT_YOU_GET.pill}
        title={MEMBERSHIP_WHAT_YOU_GET.title}
        subtitle={MEMBERSHIP_WHAT_YOU_GET.subtitle}
        steps={MEMBERSHIP_WHAT_YOU_GET.steps}
      />
      <HackathonGallery images={MEMBERSHIP_GALLERY_IMAGES} />
      <MembershipHowItWorks
        pill={MEMBERSHIP_HOW.pill}
        title={MEMBERSHIP_HOW.title}
        subtitle={MEMBERSHIP_HOW.subtitle}
        steps={MEMBERSHIP_HOW.steps}
      />
      <MembershipEnrolSection />
    </>
  );
}
