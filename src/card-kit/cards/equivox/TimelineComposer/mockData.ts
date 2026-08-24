import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export const TIMELINE_COMPOSER_USER_ID = '307b6421-ad06-4693-a4bf-f0a29eb81d2d';

export function getTimelineComposerPollOptions(t: CardKitCardTranslator) {
  return t.raw('mockData.TIMELINE_COMPOSER_POLL_OPTIONS') as string[];
}
