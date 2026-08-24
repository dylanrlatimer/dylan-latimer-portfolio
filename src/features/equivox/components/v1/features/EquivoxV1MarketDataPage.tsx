'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import CompanyPageCard3D from '@/card-kit/cards/equivox/CompanyPage/CompanyPageCard3D';
import CompanyStockPanel3DCard from '@/card-kit/cards/equivox/CompanyStockPanel/CompanyStockPanel3DCard';
import CompanyRealtime3DCard from '@/card-kit/cards/equivox/CompanyRealtime/CompanyRealtime3DCard';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import EquivoxV1FeatureBottomNav from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureBottomNav';
import EquivoxV1FeatureHero from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureHero';
import EquivoxV1FeaturePageShell from '@/features/equivox/components/v1/feature-page/EquivoxV1FeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

// TODO: Make first card not auto complete for this PARTICULAR page.

export default function EquivoxV1MarketDataPage() {
  const t = useTranslations('EquivoxV1Pages.market-data');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'stock-pages',
      title: t('sections.stock-pages.title'),
      reverse: false,
      Card: CompanyPageCard3D,
      triggerThreshold: 0.45,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.stock-pages.paragraphs') as string[],
        lists: t.raw('sections.stock-pages.lists') as string[][],
      }),
    },
    {
      id: 'stock-panel-carousel',
      title: t('sections.stock-panel-carousel.title'),
      reverse: true,
      Card: CompanyStockPanel3DCard,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.stock-panel-carousel.paragraphs') as string[],
      }),
    },
    {
      id: 'realtime-strategy',
      title: t('sections.realtime-strategy.title'),
      reverse: false,
      Card: CompanyRealtime3DCard,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.realtime-strategy.paragraphs') as string[],
      }),
    },
  ];

  return (
    <EquivoxV1FeaturePageShell heroTimelineGapPx={72}>
      <EquivoxV1FeatureHero slug='market-data' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <EquivoxV1FeatureBottomNav slug='market-data' />
    </EquivoxV1FeaturePageShell>
  );
}
