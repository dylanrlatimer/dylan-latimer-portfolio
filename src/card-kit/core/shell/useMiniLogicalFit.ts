'use client';

import { useCallback, useLayoutEffect, useRef } from 'react';

type UseMiniLogicalFitOptions = {
  /** Logical canvas width before scaling (matches 3D pageWidth). */
  logicalPageWidth: number;
  /** Inset inside the frame on all sides (px). */
  paddingPx?: number;
  /**
   * When content is shorter than the frame (vertical slack), allow scaling above
   * width-fit by up to this multiplier. 1 = strict min(width, height) fit.
   */
  maxScaleOverWidthFit?: number;
};

/**
 * Uniform zoom. Uses min(width-fit, height-fit) when content is tall.
 * When content is short, can scale up toward height-fit (capped) to reduce
 * bottom dead space — pass maxScaleOverWidthFit > 1 per card.
 */
export function useMiniLogicalFit({
  logicalPageWidth,
  paddingPx = 16,
  maxScaleOverWidthFit = 1,
}: UseMiniLogicalFitOptions) {
  const shellRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const fit = useCallback(() => {
    const shell = shellRef.current;
    const canvas = canvasRef.current;
    if (!shell || !canvas) return;

    const availW = shell.clientWidth - paddingPx * 2;
    const availH = shell.clientHeight - paddingPx * 2;
    if (availW < 1 || availH < 1 || logicalPageWidth < 1) return;

    canvas.style.zoom = '1';
    void canvas.offsetHeight;

    const logicalH = canvas.offsetHeight;
    if (logicalH < 1) return;

    const scaleX = availW / logicalPageWidth;
    const scaleY = availH / logicalH;

    let next = Math.min(scaleX, scaleY);
    if (scaleY > scaleX && maxScaleOverWidthFit > 1) {
      next = Math.min(scaleY, scaleX * maxScaleOverWidthFit);
    }

    if (!Number.isFinite(next) || next <= 0) return;
    canvas.style.zoom = String(next);
  }, [logicalPageWidth, paddingPx, maxScaleOverWidthFit]);

  useLayoutEffect(() => {
    fit();
    const ro = new ResizeObserver(fit);
    const shell = shellRef.current;
    const canvas = canvasRef.current;
    if (shell) ro.observe(shell);
    if (canvas) ro.observe(canvas);
    return () => ro.disconnect();
  }, [fit]);

  return { shellRef, canvasRef };
}
