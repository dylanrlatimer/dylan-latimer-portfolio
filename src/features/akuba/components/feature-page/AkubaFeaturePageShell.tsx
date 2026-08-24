'use client';

import type { CSSProperties, ReactNode } from 'react';
import { PageShell } from '@/common/ui/PageShell';
import '@/features/akuba/styles/akuba.tokens.css';
import Footer from '@/features/home/components/Footer';
import s from './AkubaFeaturePage.module.css';

export type AkubaFeaturePageShellProps = {
  children: ReactNode;
  heroTimelineGapPx: number;
};

export default function AkubaFeaturePageShell({ children, heroTimelineGapPx }: AkubaFeaturePageShellProps) {
  const mainStyle = {
    '--feature-hero-timeline-gap': `${heroTimelineGapPx}px`,
  } as CSSProperties;

  return (
    <PageShell variant='akuba' data-feature-project='akuba'>
      <main id='main-content' className={s.featurePage} style={mainStyle}>
        {children}
      </main>
      <Footer />
    </PageShell>
  );
}
