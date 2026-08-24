import type { ComponentType, ReactNode } from 'react';

export interface TimelineDot {
  id: string;
  offset: number;
}

export interface TimelineCardProps {
  animateIn?: boolean;
  borderUnlocked?: boolean;
}

export interface TimelineSection {
  id: string;
  title: string;
  content: ReactNode;
  Card: ComponentType<TimelineCardProps>;
  reverse: boolean;
  triggerThreshold: number;
  triggerRootMargin: string;
}
