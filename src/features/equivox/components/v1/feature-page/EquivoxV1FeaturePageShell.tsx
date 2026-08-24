'use client';

import type { CSSProperties, ReactNode } from 'react';
import { PageShell } from '@/common/ui/PageShell';
import '@/features/equivox/styles/equivox-v1.tokens.css';
import Footer from '@/features/home/components/Footer';
import s from './EquivoxV1FeaturePage.module.css';

export type EquivoxV1FeaturePageShellProps = {
  children: ReactNode;
  heroTimelineGapPx: number;
};

export default function EquivoxV1FeaturePageShell({ children, heroTimelineGapPx }: EquivoxV1FeaturePageShellProps) {
  const mainStyle = {
    '--feature-hero-timeline-gap': `${heroTimelineGapPx}px`,
  } as CSSProperties;

  return (
    <PageShell variant='home' data-feature-project='equivox'>
      <main id='main-content' className={s.featurePage} style={mainStyle}>
        {children}
      </main>
      <Footer />
    </PageShell>
  );
}
