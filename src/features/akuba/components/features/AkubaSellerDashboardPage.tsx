'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import SellerDashboardProfileCard3D from '@/card-kit/cards/akuba/SellerDashboardProfile/SellerDashboardProfileCard3D';
import SellerDashboardProductsCard3D from '@/card-kit/cards/akuba/SellerDashboardProducts/SellerDashboardProductsCard3D';
import SellerDashboardImagesCard3D from '@/card-kit/cards/akuba/SellerDashboardImages/SellerDashboardImagesCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import AkubaFeatureBottomNav from '@/features/akuba/components/feature-page/AkubaFeatureBottomNav';
import AkubaFeatureHero from '@/features/akuba/components/feature-page/AkubaFeatureHero';
import AkubaFeaturePageShell from '@/features/akuba/components/feature-page/AkubaFeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function AkubaSellerDashboardPage() {
  const t = useTranslations('AkubaPages.seller-dashboard');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'profile',
      title: t('sections.profile.title'),
      reverse: false,
      Card: SellerDashboardProfileCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.profile.paragraphs') as string[],
      }),
    },
    {
      id: 'product-builder',
      title: t('sections.product-builder.title'),
      reverse: true,
      Card: SellerDashboardProductsCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.product-builder.paragraphs') as string[],
      }),
    },
    {
      id: 'image-pipeline',
      title: t('sections.image-pipeline.title'),
      reverse: false,
      Card: SellerDashboardImagesCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.image-pipeline.paragraphs') as string[],
      }),
    },
  ];

  return (
    <AkubaFeaturePageShell heroTimelineGapPx={72}>
      <AkubaFeatureHero slug='seller-dashboard' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <AkubaFeatureBottomNav slug='seller-dashboard' marginTopPx={50} />
    </AkubaFeaturePageShell>
  );
}
