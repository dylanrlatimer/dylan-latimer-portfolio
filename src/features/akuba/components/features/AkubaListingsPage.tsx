'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import ListingsProductPageCard3D from '@/card-kit/cards/akuba/ListingsProductPage/ListingsProductPageCard3D';
import ListingsSellerPageCard3D from '@/card-kit/cards/akuba/ListingsSellerPage/ListingsSellerPageCard3D';
import ListingsFavoritesPageCard3D from '@/card-kit/cards/akuba/ListingsFavoritesPage/ListingsFavoritesPageCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import AkubaFeatureBottomNav from '@/features/akuba/components/feature-page/AkubaFeatureBottomNav';
import AkubaFeatureHero from '@/features/akuba/components/feature-page/AkubaFeatureHero';
import AkubaFeaturePageShell from '@/features/akuba/components/feature-page/AkubaFeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function AkubaListingsPage() {
  const t = useTranslations('AkubaPages.listings');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'product-page',
      title: t('sections.product-page.title'),
      reverse: false,
      Card: ListingsProductPageCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.product-page.paragraphs') as string[],
      }),
    },
    {
      id: 'seller-storefront',
      title: t('sections.seller-storefront.title'),
      reverse: true,
      Card: ListingsSellerPageCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.seller-storefront.paragraphs') as string[],
      }),
    },
    {
      id: 'my-favorites',
      title: t('sections.my-favorites.title'),
      reverse: false,
      Card: ListingsFavoritesPageCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.my-favorites.paragraphs') as string[],
      }),
    },
  ];

  return (
    <AkubaFeaturePageShell heroTimelineGapPx={72}>
      <AkubaFeatureHero slug='listings' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <AkubaFeatureBottomNav slug='listings' marginTopPx={50} />
    </AkubaFeaturePageShell>
  );
}
