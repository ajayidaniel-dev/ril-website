import {
  PARTNERSHIP_FUTURE_PLANS,
  PARTNERSHIP_HERO,
  PARTNERSHIP_HOW_IT_WORKS,
  PARTNERSHIP_INTRO,
  PARTNERSHIP_OUR_STORY_HEADER,
  PARTNERSHIP_SPONSORSHIP,
  PARTNERSHIP_SPONSOR_AREAS,
  PARTNERSHIP_STORY_YEARS,
} from "@/constants/partnership";
import { EcosystemSplitSection } from "@/features/ecosystem/ecosystem-split-section";
import { PartnershipFuturePlans } from "@/features/partnership/partnership-future-plans";
import { PartnershipHero } from "@/features/partnership/partnership-hero";
import { PartnershipHowItWorks } from "@/features/partnership/partnership-how-it-works";
import { PartnershipOurStory } from "@/features/partnership/partnership-our-story";
import { PartnershipSponsorAreas } from "@/features/partnership/partnership-sponsor-areas";

export function PartnershipView() {
  return (
    <>
      <PartnershipHero content={PARTNERSHIP_HERO} />

      <PartnershipOurStory
        header={PARTNERSHIP_OUR_STORY_HEADER}
        years={PARTNERSHIP_STORY_YEARS}
      />
      <PartnershipFuturePlans
        pill={PARTNERSHIP_FUTURE_PLANS.pill}
        title={PARTNERSHIP_FUTURE_PLANS.title}
        subtitle={PARTNERSHIP_FUTURE_PLANS.subtitle}
        cards={PARTNERSHIP_FUTURE_PLANS.cards}
      />
      <EcosystemSplitSection
        id={PARTNERSHIP_SPONSORSHIP.id}
        pill={PARTNERSHIP_SPONSORSHIP.pill}
        badgeVariant="brand"
        titleLines={PARTNERSHIP_SPONSORSHIP.titleLines}
        paragraphs={PARTNERSHIP_SPONSORSHIP.paragraphs}
      />
      <PartnershipSponsorAreas
        pill={PARTNERSHIP_SPONSOR_AREAS.pill}
        title={PARTNERSHIP_SPONSOR_AREAS.title}
        ctaHref={PARTNERSHIP_SPONSOR_AREAS.ctaHref}
        ctaLabel={PARTNERSHIP_SPONSOR_AREAS.ctaLabel}
        steps={PARTNERSHIP_SPONSOR_AREAS.steps}
      />
      <EcosystemSplitSection
        pill={PARTNERSHIP_INTRO.pill}
        badgeVariant="brand"
        titleLines={PARTNERSHIP_INTRO.titleLines}
        paragraphs={PARTNERSHIP_INTRO.paragraphs}
      />
      <PartnershipHowItWorks
        id={PARTNERSHIP_HOW_IT_WORKS.id}
        pill={PARTNERSHIP_HOW_IT_WORKS.pill}
        title={PARTNERSHIP_HOW_IT_WORKS.title}
        subtitle={PARTNERSHIP_HOW_IT_WORKS.subtitle}
        ctaHref={PARTNERSHIP_HOW_IT_WORKS.ctaHref}
        ctaLabel={PARTNERSHIP_HOW_IT_WORKS.ctaLabel}
        steps={PARTNERSHIP_HOW_IT_WORKS.steps}
      />
    </>
  );
}
