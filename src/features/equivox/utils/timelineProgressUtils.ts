import type { TimelineDot } from '../types/timeline';

export interface TimelineProgressResult {
  targetProgress: number;
  dotOffsets: TimelineDot[];
}

export function computeTimelineProgress(timelineElement: HTMLElement, rowElements: HTMLElement[], sectionIds: string[]): TimelineProgressResult | null {
  if (rowElements.length === 0 || sectionIds.length === 0) {
    return null;
  }

  const timelineRect = timelineElement.getBoundingClientRect();
  const timelineTopPage = window.scrollY + timelineRect.top;
  const rowCentersPage = rowElements.map((node) => {
    const rect = node.getBoundingClientRect();
    return window.scrollY + rect.top + rect.height * 0.5;
  });

  const firstCenter = rowCentersPage[0];
  const lastCenter = rowCentersPage[rowCentersPage.length - 1];
  const span = Math.max(1, lastCenter - firstCenter);
  const readerY = window.scrollY + window.innerHeight * 0.75;
  const scrollTarget = Math.min(1, Math.max(0, (readerY - firstCenter) / span));
  const firstDotOffset = Math.min(1, Math.max(0, (rowCentersPage[0] - timelineTopPage) / Math.max(1, timelineRect.height)));
  const nextTarget = Math.max(scrollTarget, firstDotOffset);

  const dotOffsets: TimelineDot[] = sectionIds.slice(0, rowElements.length).map((id, index) => ({
    id,
    offset: Math.min(1, Math.max(0, (rowCentersPage[index] - timelineTopPage) / Math.max(1, timelineRect.height))),
  }));

  return { targetProgress: nextTarget, dotOffsets };
}
