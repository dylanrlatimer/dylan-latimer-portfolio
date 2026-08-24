'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import ModerationReportCard3D from '@/card-kit/cards/akuba/ModerationReport/ModerationReportCard3D';
import ModerationInboxCard3D from '@/card-kit/cards/akuba/ModerationInbox/ModerationInboxCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import AkubaFeatureBottomNav from '@/features/akuba/components/feature-page/AkubaFeatureBottomNav';
import AkubaFeatureHero from '@/features/akuba/components/feature-page/AkubaFeatureHero';
import AkubaFeaturePageShell from '@/features/akuba/components/feature-page/AkubaFeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function AkubaModerationPage() {
  const t = useTranslations('AkubaPages.moderation');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'report-intake',
      title: t('sections.report-intake.title'),
      reverse: false,
      Card: ModerationReportCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.report-intake.paragraphs') as string[],
      }),
    },
    {
      id: 'moderation-inbox',
      title: t('sections.moderation-inbox.title'),
      reverse: true,
      Card: ModerationInboxCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.moderation-inbox.paragraphs') as string[],
      }),
    },
  ];

  return (
    <AkubaFeaturePageShell heroTimelineGapPx={72}>
      <AkubaFeatureHero slug='moderation' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <AkubaFeatureBottomNav slug='moderation' marginTopPx={50} />
    </AkubaFeaturePageShell>
  );
}
