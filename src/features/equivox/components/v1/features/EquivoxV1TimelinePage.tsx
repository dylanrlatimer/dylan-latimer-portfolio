'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import TimelinePostsCard3D from '@/card-kit/cards/equivox/TimelinePosts/TimelinePostsCard3D';
import TimelineComposerCard3D from '@/card-kit/cards/equivox/TimelineComposer/TimelineComposerCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import EquivoxV1FeatureBottomNav from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureBottomNav';
import EquivoxV1FeatureHero from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureHero';
import EquivoxV1FeaturePageShell from '@/features/equivox/components/v1/feature-page/EquivoxV1FeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function EquivoxV1TimelinePage() {
  const t = useTranslations('EquivoxV1Pages.timeline');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'feed',
      title: t('sections.feed.title'),
      reverse: false,
      Card: TimelinePostsCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.feed.paragraphs') as string[],
      }),
    },
    {
      id: 'composer-media',
      title: t('sections.composer-media.title'),
      reverse: true,
      Card: TimelineComposerCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.composer-media.paragraphs') as string[],
        list: t.raw('sections.composer-media.list') as string[],
      }),
    },
  ];

  return (
    <EquivoxV1FeaturePageShell heroTimelineGapPx={72}>
      <EquivoxV1FeatureHero slug='timeline' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <EquivoxV1FeatureBottomNav slug='timeline' />
    </EquivoxV1FeaturePageShell>
  );
}
