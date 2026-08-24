'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import SearchProductsCard3D from '@/card-kit/cards/akuba/SearchProducts/SearchProductsCard3D';
import SearchSellersCard3D from '@/card-kit/cards/akuba/SearchSellers/SearchSellersCard3D';
import SearchFiltersCard3D from '@/card-kit/cards/akuba/SearchFilters/SearchFiltersCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import AkubaFeatureBottomNav from '@/features/akuba/components/feature-page/AkubaFeatureBottomNav';
import AkubaFeatureHero from '@/features/akuba/components/feature-page/AkubaFeatureHero';
import AkubaFeaturePageShell from '@/features/akuba/components/feature-page/AkubaFeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function AkubaSearchPage() {
  const t = useTranslations('AkubaPages.search');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'product-search',
      title: t('sections.product-search.title'),
      reverse: false,
      Card: SearchProductsCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.product-search.paragraphs') as string[],
      }),
    },
    {
      id: 'seller-search',
      title: t('sections.seller-search.title'),
      reverse: true,
      Card: SearchSellersCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.seller-search.paragraphs') as string[],
      }),
    },
    {
      id: 'filtering',
      title: t('sections.filtering.title'),
      reverse: false,
      Card: SearchFiltersCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.filtering.paragraphs') as string[],
      }),
    },
  ];

  return (
    <AkubaFeaturePageShell heroTimelineGapPx={72}>
      <AkubaFeatureHero slug='search' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <AkubaFeatureBottomNav slug='search' marginTopPx={50} />
    </AkubaFeaturePageShell>
  );
}
