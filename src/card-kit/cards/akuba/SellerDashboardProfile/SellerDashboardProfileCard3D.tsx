'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { PAGE_SCROLL } from './mockData';
import { DashboardSidebarMock, SellerDashboardProfileMock } from './SellerDashboardProfileSections';
import { config } from './config';
import styles from './SellerDashboardProfileCard3D.module.css';

export default function SellerDashboardProfileCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [scrollDistance, setScrollDistance] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    const updateScrollDistance = () => {
      const distance = Math.max(0, content.offsetHeight - viewport.clientHeight);
      setScrollDistance(distance);
    };

    updateScrollDistance();
    const observer = new ResizeObserver(updateScrollDistance);
    observer.observe(viewport);
    observer.observe(content);
    window.addEventListener('resize', updateScrollDistance);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScrollDistance);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const canAnimate = scrollDistance > 0 && !prefersReducedMotion;
  const durationSeconds =
    scrollDistance > 0
      ? Math.max(scrollDistance / PAGE_SCROLL.scrollSpeedPxPerSec, PAGE_SCROLL.minDurationSec)
      : 0;

  const trackStyle = {
    '--scroll-distance': `${scrollDistance}px`,
    '--scroll-duration': `${durationSeconds.toFixed(2)}s`,
  } as CSSProperties;

  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <div className={styles.splitView} aria-hidden>
          <DashboardSidebarMock />
          <div className={styles.detailViewport} ref={viewportRef}>
            <div
              ref={contentRef}
              className={`${styles.pageTrack} ${canAnimate ? styles.pageTrackAnimate : ''}`}
              style={trackStyle}>
              <SellerDashboardProfileMock />
            </div>
          </div>
        </div>
      </div>
    </AkubaShell3D>
  );
}
