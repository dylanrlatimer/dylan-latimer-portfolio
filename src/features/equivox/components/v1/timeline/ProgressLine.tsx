import { useId } from 'react';
import { useDotUnlock } from '@/features/equivox/hooks/useDotUnlock';
import { useSmoothProgress } from '@/features/equivox/hooks/useSmoothProgress';
import type { TimelineDot } from '@/features/equivox/types/timeline';
import { ProgressLineDot } from './ProgressLineDot';
import s from './ProgressLine.module.css';

// TODO: Circle/Line misalignment if you zoom in enough.

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

interface ProgressLineProps {
  targetProgress: number;
  dots: TimelineDot[];
  onDotUnlock?: (dotId: string) => void;
  stiffness?: number;
  damping?: number;
  dotUnlockWindow?: number;
}

export default function ProgressLine({ targetProgress, dots, onDotUnlock, stiffness = 0.14, damping = 0.72, dotUnlockWindow = 0.085 }: ProgressLineProps) {
  const gradientId = useId();
  const displayProgress = useSmoothProgress(targetProgress, { stiffness, damping });
  useDotUnlock(displayProgress, dots, onDotUnlock);

  const firstDotOffset = dots[0]?.offset ?? 0;
  const lastDotOffset = dots[dots.length - 1]?.offset ?? 1;
  const railHeightSpan = Math.max(0.0001, lastDotOffset - firstDotOffset);
  const relativeProgress = clamp01((displayProgress - firstDotOffset) / railHeightSpan);
  const railStyle = {
    top: `${firstDotOffset * 100}%`,
    bottom: `${(1 - lastDotOffset) * 100}%`,
  };

  return (
    <div className={s.progressLine} aria-hidden>
      <span className={s.progressLine__track} style={railStyle} />
      <span className={s.progressLine__fill} style={{ ...railStyle, transform: `scaleY(${relativeProgress})` }} />

      {dots.map((dot) => (
        <ProgressLineDot key={dot.id} dot={dot} displayProgress={displayProgress} dotUnlockWindow={dotUnlockWindow} gradientIdPrefix={gradientId} />
      ))}
    </div>
  );
}
