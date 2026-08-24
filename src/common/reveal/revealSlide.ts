import type { CSSProperties } from 'react';

export type RevealSlideDirection = 'left' | 'right' | 'up';

// Styles for `.reveal-slide` under a visible ancestor (`[data-reveal=visible]`)
export function revealSlide(direction: RevealSlideDirection, index: number = 0): CSSProperties {
  const base = { '--sr-index': index } as Record<string, string | number>;

  switch (direction) {
    case 'left':
      return {
        ...base,
        '--sr-slide-x': 'var(--sr-shift-x)',
        '--sr-slide-y': '0',
        '--sr-reveal-duration': 'var(--sr-duration-flow)',
      } as CSSProperties;
    case 'right':
      return {
        ...base,
        '--sr-slide-x': 'var(--sr-shift-x-right)',
        '--sr-slide-y': '0',
        '--sr-reveal-duration': 'var(--sr-duration-flow)',
      } as CSSProperties;
    case 'up':
      return {
        ...base,
        '--sr-slide-x': '0',
        '--sr-slide-y': 'var(--sr-shift-y)',
        '--sr-reveal-duration': 'var(--sr-duration-rise)',
      } as CSSProperties;
    default:
      return base as CSSProperties;
  }
}
