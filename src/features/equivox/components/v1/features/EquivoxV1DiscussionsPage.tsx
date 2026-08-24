'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import DiscussionPageCard3D from '@/card-kit/cards/equivox/DiscussionPage/DiscussionPageCard3D';
import DiscussionThreadsCard3D from '@/card-kit/cards/equivox/DiscussionThreads/DiscussionThreadsCard3D';
import DiscussionMediaCard3D from '@/card-kit/cards/equivox/DiscussionMedia/DiscussionMediaCard3D';
import DiscussionPollingCard3D from '@/card-kit/cards/equivox/DiscussionPolling/DiscussionPollingCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import EquivoxV1FeatureBottomNav from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureBottomNav';
import EquivoxV1FeatureHero from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureHero';
import EquivoxV1FeaturePageShell from '@/features/equivox/components/v1/feature-page/EquivoxV1FeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function EquivoxV1DiscussionsPage() {
  const t = useTranslations('EquivoxV1Pages.discussions');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'posts',
      title: t('sections.posts.title'),
      reverse: false,
      Card: DiscussionPageCard3D,
      triggerThreshold: 0.45,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.posts.paragraphs') as string[],
        list: t.raw('sections.posts.list') as string[],
      }),
    },
    {
      id: 'threads',
      title: t('sections.threads.title'),
      reverse: true,
      Card: DiscussionThreadsCard3D,
      triggerThreshold: 0.3,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.threads.paragraphs') as string[],
      }),
    },
    {
      id: 'media',
      title: t('sections.media.title'),
      reverse: false,
      Card: DiscussionMediaCard3D,
      triggerThreshold: 0.35,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.media.paragraphs') as string[],
      }),
    },
    {
      id: 'polling',
      title: t('sections.polling.title'),
      reverse: true,
      Card: DiscussionPollingCard3D,
      triggerThreshold: 0.45,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.polling.paragraphs') as string[],
      }),
    },
  ];

  return (
    <EquivoxV1FeaturePageShell heroTimelineGapPx={48}>
      <EquivoxV1FeatureHero slug='discussions' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <EquivoxV1FeatureBottomNav slug='discussions' marginTopPx={50} />
    </EquivoxV1FeaturePageShell>
  );
}
