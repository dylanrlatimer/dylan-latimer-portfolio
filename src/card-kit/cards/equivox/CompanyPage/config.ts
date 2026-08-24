import type { Card3DConfig } from '../../../core/contract';
import { DEFAULT_FIT_PAGE_WIDTH_BELOW } from '../../../core/constants';

export const config: Card3DConfig = {
  pageWidth: 800,
  frameHeight: 900,
  desktopScale: 0.6,
  rotateTransform: 'rotateX(10deg) rotateY(-15deg) rotateZ(5deg)',
  fitPageWidthBelow: DEFAULT_FIT_PAGE_WIDTH_BELOW,
};
