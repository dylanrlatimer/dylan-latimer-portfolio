'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import ProposalSupportCard3D from '@/card-kit/cards/equivox/ProposalSupport/ProposalSupportCard3D';
import ProposalDraftingCard3D from '@/card-kit/cards/equivox/ProposalDrafting/ProposalDraftingCard3D';
import ProposalSignaturesSubmissionCard3D from '@/card-kit/cards/equivox/ProposalSignaturesSubmission/ProposalSignaturesSubmissionCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import EquivoxV1FeatureBottomNav from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureBottomNav';
import EquivoxV1FeatureHero from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureHero';
import EquivoxV1FeaturePageShell from '@/features/equivox/components/v1/feature-page/EquivoxV1FeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function EquivoxV1ProposalsPage() {
  const t = useTranslations('EquivoxV1Pages.proposals');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'support',
      title: t('sections.support.title'),
      reverse: false,
      Card: ProposalSupportCard3D,
      triggerThreshold: 0.45,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.support.paragraphs') as string[],
      }),
    },
    {
      id: 'drafting',
      title: t('sections.drafting.title'),
      reverse: true,
      Card: ProposalDraftingCard3D,
      triggerThreshold: 0.38,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.drafting.paragraphs') as string[],
      }),
    },
    {
      id: 'signatures-submission',
      title: t('sections.signatures-submission.title'),
      reverse: false,
      Card: ProposalSignaturesSubmissionCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.signatures-submission.paragraphs') as string[],
      }),
    },
  ];

  return (
    <EquivoxV1FeaturePageShell heroTimelineGapPx={72}>
      <EquivoxV1FeatureHero slug='proposals' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <EquivoxV1FeatureBottomNav slug='proposals' />
    </EquivoxV1FeaturePageShell>
  );
}
