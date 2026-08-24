import type { Card3DConfig } from '../../../core/contract';
import { DEFAULT_FIT_PAGE_WIDTH_BELOW } from '../../../core/constants';

export const config: Card3DConfig = {
  pageWidth: 960,
  frameHeight: 700,
  desktopScale: 0.56,
  rotateTransform: 'rotateX(8deg) rotateY(-10deg) rotateZ(3deg)',
  fitPageWidthBelow: DEFAULT_FIT_PAGE_WIDTH_BELOW,
};
