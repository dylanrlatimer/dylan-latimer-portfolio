'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import HoldingsPlaidCard3D from '@/card-kit/cards/equivox/HoldingsPlaid/HoldingsPlaidCard3D';
import HoldingsProofOfOwnershipCard3D from '@/card-kit/cards/equivox/HoldingsProofOfOwnership/HoldingsProofOfOwnershipCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import EquivoxV1FeatureBottomNav from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureBottomNav';
import EquivoxV1FeatureHero from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureHero';
import EquivoxV1FeaturePageShell from '@/features/equivox/components/v1/feature-page/EquivoxV1FeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function EquivoxV1HoldingsPage() {
  const t = useTranslations('EquivoxV1Pages.holdings');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'brokerage-verification-flow',
      title: t('sections.brokerage-verification-flow.title'),
      reverse: false,
      Card: HoldingsPlaidCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.brokerage-verification-flow.paragraphs') as string[],
      }),
    },
    {
      id: 'proof-of-ownership',
      title: t('sections.proof-of-ownership.title'),
      reverse: true,
      Card: HoldingsProofOfOwnershipCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.proof-of-ownership.paragraphs') as string[],
      }),
    },
  ];

  return (
    <EquivoxV1FeaturePageShell heroTimelineGapPx={72}>
      <EquivoxV1FeatureHero slug='holdings' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <EquivoxV1FeatureBottomNav slug='holdings' marginTopPx={50} />
    </EquivoxV1FeaturePageShell>
  );
}
