'use client';

import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

const DEFAULT_ANGLE = -45;

/** Observes card size and returns the gold border gradient start angle (degrees). */
export function useBorderAngle(cardRef: RefObject<HTMLDivElement | null>): number {
  const [borderStartAngle, setBorderStartAngle] = useState(DEFAULT_ANGLE);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const dx = width * -0.5;
      const dy = height * -0.5;
      const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 90 + 360) % 360;
      setBorderStartAngle(angle);
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [cardRef]);

  return borderStartAngle;
}
