'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { Card3DConfig, Card3DProps, CardKitThemeId } from '../contract';
import { useBorderAngle } from './useBorderAngle';
import styles from './Shell3D.module.css';

import '../styles/kit-root.css';
import '../styles/kit-primitives.css';
import '../../themes/equivox.css';
import '../../themes/equivox-layouts.css';
import '../../themes/akuba.css';
import '../../themes/demo.css';

export type Shell3DProps = Card3DProps &
  Card3DConfig & {
    theme: CardKitThemeId;
    children: ReactNode;
    className?: string;
  };

export function Shell3D({
  children,
  theme,
  animateIn = true,
  borderUnlocked = false,
  pageWidth = 800,
  frameHeight = 800,
  desktopScale = 0.55,
  rotateTransform = 'none',
  className = '',
  fitPageWidthBelow,
}: Shell3DProps) {
  const mockRootRef = useRef<HTMLDivElement>(null);
  const scaleWrapperRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const [frameHeightFromContent, setFrameHeightFromContent] = useState<number | null>(null);
  const [fittedPageWidth, setFittedPageWidth] = useState<number | null>(null);
  const borderStartAngle = useBorderAngle(floatingCardRef);

  useLayoutEffect(() => {
    const el = floatingCardRef.current;
    if (!el) return;

    const sync = () => {
      const h = Math.round(el.offsetHeight);
      if (h < 1) return;
      setFrameHeightFromContent((prev) => (prev === h ? prev : h));
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!fitPageWidthBelow) return;

    const root = mockRootRef.current;
    const wrapper = scaleWrapperRef.current;
    if (!root || !wrapper) return;

    const readScale = (): number => {
      const raw = getComputedStyle(wrapper).getPropertyValue('--mock-scale').trim();
      const parsed = parseFloat(raw);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
      return desktopScale;
    };

    const update = () => {
      const cw = root.clientWidth;
      if (cw >= fitPageWidthBelow) {
        setFittedPageWidth((prev) => (prev === null ? prev : null));
        return;
      }
      const scale = readScale();
      const maxLogical = Math.floor(cw / scale) - 1;
      const next = Math.min(pageWidth, Math.max(1, maxLogical));
      setFittedPageWidth((prev) => (prev === next ? prev : next));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(root);
    ro.observe(wrapper);
    window.addEventListener('resize', update);
    const mq1200 = window.matchMedia('(max-width: 1200px)');
    const mq768 = window.matchMedia('(max-width: 768px)');
    mq1200.addEventListener('change', update);
    mq768.addEventListener('change', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
      mq1200.removeEventListener('change', update);
      mq768.removeEventListener('change', update);
    };
  }, [fitPageWidthBelow, pageWidth, desktopScale]);

  const scaleStyle = {
    '--mock-page-width': `${fittedPageWidth ?? pageWidth}px`,
    '--mock-frame-height': `${frameHeightFromContent ?? frameHeight}px`,
    '--mock-scale-desktop': `${desktopScale}`,
  } as CSSProperties;

  const floatingStyle = {
    '--floating-border-start-angle': `${borderStartAngle}deg`,
    '--kit-mock-rotate': rotateTransform,
  } as CSSProperties;

  return (
    <div ref={mockRootRef} className={`cardKitRoot ${styles.mockRoot}`} data-theme={theme}>
      <div ref={scaleWrapperRef} className={`${styles.scaleWrapper} ${animateIn ? styles.assembleIn : ''}`} style={scaleStyle}>
        <div className={styles.cardPage}>
          <div
            ref={floatingCardRef}
            className={`${styles.floatingCard} ${borderUnlocked ? styles.floatingCardUnlocked : styles.floatingCardLocked} ${className}`}
            style={floatingStyle}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
