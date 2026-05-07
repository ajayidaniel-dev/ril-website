import {
  ECOSYSTEM_COMMUNITY_NETWORK,
  ECOSYSTEM_CTA,
  ECOSYSTEM_GALLERY_IMAGES,
  ECOSYSTEM_HERO,
  ECOSYSTEM_INNOVATION_PIPELINE,
  ECOSYSTEM_PIPELINE_HOW,
  ECOSYSTEM_TALENT_DEVELOPMENT,
  ECOSYSTEM_TALENTS,
  ECOSYSTEM_THE_NETWORK,
} from "@/constants/ecosystem";
import { HackathonGallery } from "@/features/build-with-us/hackathon-gallery";
import { EcosystemCtaBanner } from "@/features/ecosystem/ecosystem-cta-banner";
import { EcosystemHero } from "@/features/ecosystem/ecosystem-hero";
import { EcosystemPipelineHow } from "@/features/ecosystem/ecosystem-pipeline-how";
import { EcosystemSplitSection } from "@/features/ecosystem/ecosystem-split-section";
import { EcosystemTalents } from "@/features/ecosystem/ecosystem-talents";
import { EcosystemTheNetwork } from "@/features/ecosystem/ecosystem-the-network";

export function EcosystemView() {
  return (
    <>
      <EcosystemHero content={ECOSYSTEM_HERO} />

      <EcosystemSplitSection
        pill={ECOSYSTEM_COMMUNITY_NETWORK.pill}
        badgeVariant="white"
        titleLines={ECOSYSTEM_COMMUNITY_NETWORK.titleLines}
        darkSubtext={ECOSYSTEM_COMMUNITY_NETWORK.darkSubtext}
        paragraphs={ECOSYSTEM_COMMUNITY_NETWORK.paragraphs}
      />
      <HackathonGallery images={ECOSYSTEM_GALLERY_IMAGES} />
      <EcosystemTheNetwork
        pill={ECOSYSTEM_THE_NETWORK.pill}
        title={ECOSYSTEM_THE_NETWORK.title}
        ctaHref={ECOSYSTEM_THE_NETWORK.ctaHref}
        ctaLabel={ECOSYSTEM_THE_NETWORK.ctaLabel}
        steps={ECOSYSTEM_THE_NETWORK.steps}
      />
      <EcosystemSplitSection
        pill={ECOSYSTEM_INNOVATION_PIPELINE.pill}
        badgeVariant="brand"
        titleLines={ECOSYSTEM_INNOVATION_PIPELINE.titleLines}
        paragraphs={ECOSYSTEM_INNOVATION_PIPELINE.paragraphs}
      />
      <EcosystemPipelineHow
        pill={ECOSYSTEM_PIPELINE_HOW.pill}
        title={ECOSYSTEM_PIPELINE_HOW.title}
        ctaHref={ECOSYSTEM_PIPELINE_HOW.ctaHref}
        ctaLabel={ECOSYSTEM_PIPELINE_HOW.ctaLabel}
        steps={ECOSYSTEM_PIPELINE_HOW.steps}
      />
      <EcosystemSplitSection
        pill={ECOSYSTEM_TALENT_DEVELOPMENT.pill}
        badgeVariant="brand"
        titleLines={ECOSYSTEM_TALENT_DEVELOPMENT.titleLines}
        paragraphs={ECOSYSTEM_TALENT_DEVELOPMENT.paragraphs}
      />
      <EcosystemTalents
        pill={ECOSYSTEM_TALENTS.pill}
        titleLines={ECOSYSTEM_TALENTS.titleLines}
        description={ECOSYSTEM_TALENTS.description}
        ctaHref={ECOSYSTEM_TALENTS.ctaHref}
        ctaLabel={ECOSYSTEM_TALENTS.ctaLabel}
        cards={ECOSYSTEM_TALENTS.cards}
      />
      <EcosystemCtaBanner content={ECOSYSTEM_CTA} />
    </>
  );
}
