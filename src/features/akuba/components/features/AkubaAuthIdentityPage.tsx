'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import AuthenticationFlowCard3D from '@/card-kit/cards/akuba/AuthenticationFlow/AuthenticationFlowCard3D';
import AuthenticationSettingsCard3D from '@/card-kit/cards/akuba/AuthenticationSettings/AuthenticationSettingsCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import AkubaFeatureBottomNav from '@/features/akuba/components/feature-page/AkubaFeatureBottomNav';
import AkubaFeatureHero from '@/features/akuba/components/feature-page/AkubaFeatureHero';
import AkubaFeaturePageShell from '@/features/akuba/components/feature-page/AkubaFeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function AkubaAuthIdentityPage() {
  const t = useTranslations('AkubaPages.auth-identity');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'sign-in-register',
      title: t('sections.sign-in-register.title'),
      reverse: false,
      Card: AuthenticationFlowCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.sign-in-register.paragraphs') as string[],
        list: t.raw('sections.sign-in-register.list') as string[],
      }),
    },
    {
      id: 'account-settings',
      title: t('sections.account-settings.title'),
      reverse: true,
      Card: AuthenticationSettingsCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.account-settings.paragraphs') as string[],
      }),
    },
  ];

  return (
    <AkubaFeaturePageShell heroTimelineGapPx={72}>
      <AkubaFeatureHero slug='auth-identity' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <AkubaFeatureBottomNav slug='auth-identity' marginTopPx={50} />
    </AkubaFeaturePageShell>
  );
}
