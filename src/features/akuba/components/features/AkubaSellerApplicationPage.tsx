'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import SellerApplicationFormCard3D from '@/card-kit/cards/akuba/SellerApplicationForm/SellerApplicationFormCard3D';
import SellerApplicationReviewCard3D from '@/card-kit/cards/akuba/SellerApplicationReview/SellerApplicationReviewCard3D';
import SellerApplicationStatusCard3D from '@/card-kit/cards/akuba/SellerApplicationStatus/SellerApplicationStatusCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import AkubaFeatureBottomNav from '@/features/akuba/components/feature-page/AkubaFeatureBottomNav';
import AkubaFeatureHero from '@/features/akuba/components/feature-page/AkubaFeatureHero';
import AkubaFeaturePageShell from '@/features/akuba/components/feature-page/AkubaFeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function AkubaSellerApplicationPage() {
  const t = useTranslations('AkubaPages.seller-application');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'become-a-seller',
      title: t('sections.become-a-seller.title'),
      reverse: false,
      Card: SellerApplicationFormCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.become-a-seller.paragraphs') as string[],
      }),
    },
    {
      id: 'application-review',
      title: t('sections.application-review.title'),
      reverse: true,
      Card: SellerApplicationReviewCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.application-review.paragraphs') as string[],
      }),
    },
    {
      id: 'application-status',
      title: t('sections.application-status.title'),
      reverse: false,
      Card: SellerApplicationStatusCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.application-status.paragraphs') as string[],
      }),
    },
  ];

  return (
    <AkubaFeaturePageShell heroTimelineGapPx={72}>
      <AkubaFeatureHero slug='seller-application' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <AkubaFeatureBottomNav slug='seller-application' marginTopPx={50} />
    </AkubaFeaturePageShell>
  );
}
