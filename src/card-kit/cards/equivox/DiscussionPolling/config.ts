import type { Card3DConfig } from '../../../core/contract';
import { DEFAULT_FIT_PAGE_WIDTH_BELOW } from '../../../core/constants';

export const config: Card3DConfig = {
  pageWidth: 746,
  frameHeight: 400,
  desktopScale: 0.7,
  rotateTransform: 'rotateX(8deg) rotateY(9deg) rotateZ(-2deg)',
  fitPageWidthBelow: DEFAULT_FIT_PAGE_WIDTH_BELOW,
};
