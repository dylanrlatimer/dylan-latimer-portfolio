'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { TimelineDot } from '../types/timeline';
import { computeTimelineProgress } from '../utils/timelineProgressUtils';

export function useTimelineProgress(sectionIds: string[]) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLElement | null>>([]);
  const [timelineProgressTarget, setTimelineProgressTarget] = useState(0);
  const [dotOffsets, setDotOffsets] = useState<TimelineDot[]>([]);
  const [unlockedSectionIds, setUnlockedSectionIds] = useState<Record<string, true>>({});

  const registerRowRef = useRef((index: number, node: HTMLElement | null) => {
    rowRefs.current[index] = node;
  }).current;

  const recalculateTimelineProgress = useCallback(() => {
    const timelineNode = timelineRef.current;
    const rowNodes = rowRefs.current.filter((node): node is HTMLElement => Boolean(node));

    const result = timelineNode && rowNodes.length > 0 ? computeTimelineProgress(timelineNode, rowNodes, sectionIds) : null;

    if (result === null) {
      setTimelineProgressTarget(0);
      setDotOffsets([]);
      return;
    }

    setTimelineProgressTarget(result.targetProgress);
    setDotOffsets(result.dotOffsets);
  }, [sectionIds]);

  useEffect(() => {
    let frame = 0;

    const scheduleRecalc = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(recalculateTimelineProgress);
    };

    scheduleRecalc();
    window.addEventListener('scroll', scheduleRecalc, { passive: true });
    window.addEventListener('resize', scheduleRecalc);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleRecalc);
      window.removeEventListener('resize', scheduleRecalc);
    };
  }, [recalculateTimelineProgress]);

  const handleDotUnlock = useCallback((sectionId: string) => {
    setUnlockedSectionIds((prev) => {
      if (prev[sectionId]) return prev;
      return { ...prev, [sectionId]: true };
    });
  }, []);

  const timelineRailEnabled = useMemo(() => dotOffsets.length > 0, [dotOffsets.length]);

  return {
    timelineRef,
    registerRowRef,
    timelineProgressTarget,
    dotOffsets,
    unlockedSectionIds,
    handleDotUnlock,
    timelineRailEnabled,
  };
}
