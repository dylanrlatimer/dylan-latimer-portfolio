'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { dataReveal } from './dataReveal';
import { useRevealVisible } from './useRevealVisible';

export type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  threshold?: number | number[];
  rootMargin?: string;
  /** Also set `data-animate-in` (miniature entrance CSS). @default false */
  animateInDescendants?: boolean;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'ref'>;

/** In-view once → `data-reveal`. Prefer `<section>` outside for landmarks. */
export function RevealSection({ children, className = '', threshold, rootMargin, animateInDescendants = false, ...rest }: RevealSectionProps) {
  const { ref, visible } = useRevealVisible({ threshold, rootMargin });
  const mergedClass = className.trim() || undefined;

  return (
    <div
      {...rest}
      ref={ref}
      className={mergedClass}
      data-reveal={dataReveal(visible)}
      {...(animateInDescendants ? { 'data-animate-in': visible ? 'true' : 'false' } : {})}>
      {children}
    </div>
  );
}
