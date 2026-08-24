import type { Card3DConfig } from '../../../core/contract';
import { DEFAULT_FIT_PAGE_WIDTH_BELOW } from '../../../core/constants';

export const config: Card3DConfig = {
  pageWidth: 800,
  frameHeight: 550,
  desktopScale: 0.65,
  rotateTransform: 'rotateX(7deg) rotateY(-12deg) rotateZ(4deg)',
  fitPageWidthBelow: DEFAULT_FIT_PAGE_WIDTH_BELOW,
};
