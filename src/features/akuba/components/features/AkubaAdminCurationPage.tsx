'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import AdminDashboardStorefrontCard3D from '@/card-kit/cards/akuba/AdminDashboardStorefront/AdminDashboardStorefrontCard3D';
import AdminDashboardCategoriesCard3D from '@/card-kit/cards/akuba/AdminDashboardCategories/AdminDashboardCategoriesCard3D';
import AdminDashboardMarketsCard3D from '@/card-kit/cards/akuba/AdminDashboardMarkets/AdminDashboardMarketsCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import AkubaFeatureBottomNav from '@/features/akuba/components/feature-page/AkubaFeatureBottomNav';
import AkubaFeatureHero from '@/features/akuba/components/feature-page/AkubaFeatureHero';
import AkubaFeaturePageShell from '@/features/akuba/components/feature-page/AkubaFeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function AkubaAdminCurationPage() {
  const t = useTranslations('AkubaPages.admin-curation');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'storefront',
      title: t('sections.storefront.title'),
      reverse: false,
      Card: AdminDashboardStorefrontCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.storefront.paragraphs') as string[],
      }),
    },
    {
      id: 'categories',
      title: t('sections.categories.title'),
      reverse: true,
      Card: AdminDashboardCategoriesCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.categories.paragraphs') as string[],
      }),
    },
    {
      id: 'markets',
      title: t('sections.markets.title'),
      reverse: false,
      Card: AdminDashboardMarketsCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.markets.paragraphs') as string[],
      }),
    },
  ];

  return (
    <AkubaFeaturePageShell heroTimelineGapPx={72}>
      <AkubaFeatureHero slug='admin-curation' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <AkubaFeatureBottomNav slug='admin-curation' marginTopPx={50} />
    </AkubaFeaturePageShell>
  );
}
