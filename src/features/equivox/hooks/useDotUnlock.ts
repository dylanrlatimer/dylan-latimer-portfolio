import { useEffect, useRef } from 'react';
import type { TimelineDot } from '../types/timeline';

export function useDotUnlock(displayProgress: number, dots: TimelineDot[], onDotUnlock: ((dotId: string) => void) | undefined): void {
  const unlockedRef = useRef<Record<string, true>>({});

  useEffect(() => {
    if (!onDotUnlock) return;

    dots.forEach((dot) => {
      const unlocked = displayProgress >= dot.offset;
      if (!unlocked || unlockedRef.current[dot.id]) return;
      unlockedRef.current[dot.id] = true;
      onDotUnlock(dot.id);
    });
  }, [displayProgress, dots, onDotUnlock]);
}
