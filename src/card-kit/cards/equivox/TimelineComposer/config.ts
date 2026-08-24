import type { Card3DConfig } from '../../../core/contract';
import { DEFAULT_FIT_PAGE_WIDTH_BELOW } from '../../../core/constants';

export const config: Card3DConfig = {
  pageWidth: 760,
  frameHeight: 550,
  desktopScale: 0.72,
  rotateTransform: 'rotateX(9deg) rotateY(16deg) rotateZ(-5deg)',
  fitPageWidthBelow: DEFAULT_FIT_PAGE_WIDTH_BELOW,
};
