import { useEffect, useRef, useState } from 'react';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const SETTLE_THRESHOLD = 0.0007;
const RENDER_THROTTLE = 0.002;

export interface UseSmoothProgressOptions {
  stiffness?: number;
  damping?: number;
}

function isSpringSettled(safeTarget: number, safeNext: number, velocity: number): boolean {
  return Math.abs(safeTarget - safeNext) < SETTLE_THRESHOLD && Math.abs(velocity) < SETTLE_THRESHOLD;
}

export function useSmoothProgress(targetProgress: number, options: UseSmoothProgressOptions = {}): number {
  const { stiffness = 0.14, damping = 0.72 } = options;
  const [displayProgress, setDisplayProgress] = useState(0);
  const displayProgressRef = useRef(0);
  const velocityRef = useRef(0);
  const targetProgressRef = useRef(targetProgress);
  const stiffnessRef = useRef(stiffness);
  const dampingRef = useRef(damping);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const kickRef = useRef<() => void>(() => {});

  targetProgressRef.current = targetProgress;
  stiffnessRef.current = stiffness;
  dampingRef.current = damping;

  useEffect(() => {
    const step = () => {
      const safeTarget = clamp01(targetProgressRef.current);
      const current = displayProgressRef.current;
      const delta = safeTarget - current;

      velocityRef.current += delta * stiffnessRef.current;
      velocityRef.current *= dampingRef.current;

      let next = current + velocityRef.current;

      if (Math.abs(safeTarget - next) < SETTLE_THRESHOLD && Math.abs(velocityRef.current) < SETTLE_THRESHOLD) {
        next = safeTarget;
        velocityRef.current = 0;
      }

      const rawNext = clamp01(next);
      const safeNext = rawNext > safeTarget ? safeTarget : rawNext;
      if (rawNext > safeTarget) velocityRef.current = 0;
      displayProgressRef.current = safeNext;

      const settled = isSpringSettled(safeTarget, safeNext, velocityRef.current);
      if (Math.abs(safeNext - current) >= RENDER_THROTTLE || settled) {
        setDisplayProgress(safeNext);
      }

      if (settled) {
        runningRef.current = false;
        rafRef.current = 0;
        return;
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    const kick = () => {
      if (runningRef.current) return;

      const safeTarget = clamp01(targetProgressRef.current);
      const current = displayProgressRef.current;
      if (isSpringSettled(safeTarget, current, velocityRef.current)) return;

      runningRef.current = true;
      rafRef.current = window.requestAnimationFrame(step);
    };

    kickRef.current = kick;
    kick();

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      runningRef.current = false;
    };
  }, []);

  useEffect(() => {
    kickRef.current();
  }, [targetProgress]);

  return displayProgress;
}
