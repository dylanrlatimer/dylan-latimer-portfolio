'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import HomepageFeaturedCard3D from '@/card-kit/cards/akuba/HomepageFeatured/HomepageFeaturedCard3D';
import HomepageCategoriesCard3D from '@/card-kit/cards/akuba/HomepageCategories/HomepageCategoriesCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import AkubaFeatureBottomNav from '@/features/akuba/components/feature-page/AkubaFeatureBottomNav';
import AkubaFeatureHero from '@/features/akuba/components/feature-page/AkubaFeatureHero';
import AkubaFeaturePageShell from '@/features/akuba/components/feature-page/AkubaFeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function AkubaHomepagePage() {
  const t = useTranslations('AkubaPages.homepage');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'featured-content',
      title: t('sections.featured-content.title'),
      reverse: false,
      Card: HomepageFeaturedCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.featured-content.paragraphs') as string[],
      }),
    },
    {
      id: 'shop-by-category',
      title: t('sections.shop-by-category.title'),
      reverse: true,
      Card: HomepageCategoriesCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.shop-by-category.paragraphs') as string[],
      }),
    },
  ];

  return (
    <AkubaFeaturePageShell heroTimelineGapPx={72}>
      <AkubaFeatureHero slug='homepage' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <AkubaFeatureBottomNav slug='homepage' marginTopPx={50} />
    </AkubaFeaturePageShell>
  );
}
