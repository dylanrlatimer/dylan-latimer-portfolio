'use client';

import { useId } from 'react';

interface ChevronLeftIconProps {
  width?: number;
  height?: number;
  className?: string;
  gradient?: boolean;
  stroke?: string;
}

export default function ChevronLeftIcon({ width = 16, height = 16, className, gradient = false, stroke = 'currentColor' }: ChevronLeftIconProps) {
  const uid = useId();
  const gradId = `chevron-left-grad-${uid.replace(/:/g, '')}`;

  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 24 24' fill='none' className={className} aria-hidden>
      {gradient ? (
        <defs>
          <linearGradient id={gradId} x1='0%' y1='0%' x2='100%' y2='0%'>
            <stop offset='0%' stopColor='var(--accent-gradient-1, #ffd600)' />
            <stop offset='34%' stopColor='var(--accent-gradient-2, #ffb300)' />
            <stop offset='50%' stopColor='var(--accent-gradient-3, #ffa800)' />
            <stop offset='66%' stopColor='var(--accent-gradient-4, #ffd600)' />
            <stop offset='100%' stopColor='var(--accent-gradient-5, #ffb300)' />
          </linearGradient>
        </defs>
      ) : null}
      <path d='M15 18l-6-6 6-6' stroke={gradient ? `url(#${gradId})` : stroke} strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}
