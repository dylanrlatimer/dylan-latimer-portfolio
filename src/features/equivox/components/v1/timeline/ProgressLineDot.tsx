import type { TimelineDot } from '@/features/equivox/types/timeline';
import s from './ProgressLine.module.css';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const DOT_RING_RADIUS = 8;
const DOT_RING_STROKE = 2;
const DOT_CIRCUMFERENCE = 2 * Math.PI * DOT_RING_RADIUS;

interface ProgressLineDotProps {
  dot: TimelineDot;
  displayProgress: number;
  dotUnlockWindow: number;
  gradientIdPrefix: string;
}

export function ProgressLineDot({ dot, displayProgress, dotUnlockWindow, gradientIdPrefix }: ProgressLineDotProps) {
  const ringProgress = clamp01((displayProgress - (dot.offset - dotUnlockWindow)) / dotUnlockWindow);
  const dashOffset = DOT_CIRCUMFERENCE * (1 - ringProgress);
  const isUnlocked = displayProgress >= dot.offset;

  return (
    <span className={s.progressLine__dotWrap} style={{ top: `${dot.offset * 100}%` }}>
      <svg className={s.progressLine__dotRing} viewBox='0 0 24 24' focusable='false'>
        <defs>
          <linearGradient id={`${gradientIdPrefix}-${dot.id}`} x1='0%' y1='0%' x2='100%' y2='0%'>
            <stop offset='0%' stopColor='var(--accent-gradient-1, #ffd600)' />
            <stop offset='34%' stopColor='var(--accent-gradient-2, #ffb300)' />
            <stop offset='50%' stopColor='var(--accent-gradient-3, #ffa800)' />
            <stop offset='66%' stopColor='var(--accent-gradient-4, #ffd600)' />
            <stop offset='100%' stopColor='var(--accent-gradient-5, #ffb300)' />
          </linearGradient>
        </defs>

        <circle className={s.progressLine__dotRingTrack} cx='12' cy='12' r={DOT_RING_RADIUS} strokeWidth={DOT_RING_STROKE} />
        <circle
          className={s.progressLine__dotRingFill}
          cx='12'
          cy='12'
          r={DOT_RING_RADIUS}
          strokeWidth={DOT_RING_STROKE}
          stroke={`url(#${gradientIdPrefix}-${dot.id})`}
          strokeDasharray={DOT_CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
        />
      </svg>

      <span className={`${s.progressLine__dotCore} ${isUnlocked ? s.progressLine__dotCoreActive : ''}`} />
    </span>
  );
}
