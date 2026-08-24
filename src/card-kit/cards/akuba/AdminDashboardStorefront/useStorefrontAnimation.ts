'use client';

import { useEffect, useRef, useState } from 'react';
import { ANIMATION, type StorefrontViewId } from './mockData';

type StorefrontView = {
  id: StorefrontViewId;
  label: string;
  icon: 'arrowUpDown' | 'layoutList' | 'star' | 'store' | 'barChart' | 'eye' | 'help';
};

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export function useStorefrontAnimation(views: StorefrontView[]) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [panelVisible, setPanelVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const runIdRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const runId = runIdRef.current + 1;
    runIdRef.current = runId;
    const isCancelled = () => runIdRef.current !== runId;

    async function cycle() {
      while (!isCancelled()) {
        await sleep(ANIMATION.sectionDurationMs);
        if (isCancelled()) return;

        setPanelVisible(false);
        await sleep(ANIMATION.fadeMs);
        if (isCancelled()) return;

        setActiveIndex((prev) => (prev + 1) % views.length);
        setPanelVisible(true);
      }
    }

    void cycle();

    return () => {
      runIdRef.current += 1;
    };
  }, [prefersReducedMotion, views.length]);

  return {
    activeIndex,
    activeView: views[activeIndex],
    panelVisible,
  };
}
