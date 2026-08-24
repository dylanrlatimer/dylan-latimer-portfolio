import type { UseRevealVisibleOptions } from '@/common/reveal';
import { DEFAULT_FIT_PAGE_WIDTH_BELOW } from '@/card-kit/core/constants';

// Matches MainColumn / globals mobile breakpoint (768px).
export const EQUIVOX_V1_IN_VIEW_MOBILE_QUERY = '(max-width: 768px)' as const;

// Equivox v1: earlier scroll-trigger on small viewports (feature grid + timeline rows).
export const EQUIVOX_V1_IN_VIEW_MOBILE: UseRevealVisibleOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px 22% 0px',
};

/*
 * Wide mocks: enable card-kit shell `fitPageWidthBelow` with this value so logical `pageWidth` shrinks
 * when the shell's container is narrower (avoids `max-width: 100%` boxing a wider scaled paint).
 */
export const EQUIVOX_V1_MOCK_FIT_PAGE_WIDTH_BELOW = DEFAULT_FIT_PAGE_WIDTH_BELOW;
