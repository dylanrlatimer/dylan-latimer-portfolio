'use client';

import { useTranslations } from 'next-intl';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import AuthSignUpCard3D from '@/card-kit/cards/equivox/AuthSignUp/AuthSignUpCard3D';
import AuthSettingsCard3D from '@/card-kit/cards/equivox/AuthSettings/AuthSettingsCard3D';
import AuthProfileCard3D from '@/card-kit/cards/equivox/AuthProfile/AuthProfileCard3D';
import AuthAdminCard3D from '@/card-kit/cards/equivox/AuthAdmin/AuthAdminCard3D';
import Timeline from '@/features/equivox/components/v1/timeline/Timeline';
import EquivoxV1FeatureBottomNav from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureBottomNav';
import EquivoxV1FeatureHero from '@/features/equivox/components/v1/feature-page/EquivoxV1FeatureHero';
import EquivoxV1FeaturePageShell from '@/features/equivox/components/v1/feature-page/EquivoxV1FeaturePageShell';
import { buildV1FeatureSectionContent } from '@/features/equivox/components/v1/feature-page/buildV1FeatureSectionContent';

export default function EquivoxV1AuthAdminPage() {
  const t = useTranslations('EquivoxV1Pages.auth-admin');
  const intro = t.raw('hero.intro') as string[];

  const sections: TimelineSection[] = [
    {
      id: 'sign-in-sign-up',
      title: t('sections.sign-in-sign-up.title'),
      reverse: false,
      Card: AuthSignUpCard3D,
      triggerThreshold: 0.42,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.sign-in-sign-up.paragraphs') as string[],
      }),
    },
    {
      id: 'profile',
      title: t('sections.profile.title'),
      reverse: true,
      Card: AuthProfileCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.profile.paragraphs') as string[],
      }),
    },
    {
      id: 'admin-panel',
      title: t('sections.admin-panel.title'),
      reverse: false,
      Card: AuthAdminCard3D,
      triggerThreshold: 0.38,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.admin-panel.paragraphs') as string[],
      }),
    },
    {
      id: 'settings',
      title: t('sections.settings.title'),
      reverse: true,
      Card: AuthSettingsCard3D,
      triggerThreshold: 0.4,
      triggerRootMargin: '0px 0px -10% 0px',
      content: buildV1FeatureSectionContent({
        paragraphs: t.raw('sections.settings.paragraphs') as string[],
      }),
    },
  ];

  return (
    <EquivoxV1FeaturePageShell heroTimelineGapPx={48}>
      <EquivoxV1FeatureHero slug='auth-admin' title={t('hero.title')} intro={intro as [string, ...string[]]} />
      <Timeline sections={sections} />
      <EquivoxV1FeatureBottomNav slug='auth-admin' marginTopPx={100} />
    </EquivoxV1FeaturePageShell>
  );
}
