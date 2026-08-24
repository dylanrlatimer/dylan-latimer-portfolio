import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export const DISCUSSION_POLLING_USER_ID = '307b6421-ad06-4693-a4bf-f0a29eb81d2d';
export const DISCUSSION_POLLING_POST_GHOST_WIDTHS = ['84%', '57%'] as const;

const POLL_OPTION_IDS = ['opt-1', 'opt-2', 'opt-3'] as const;

export function getDiscussionPollingOptions(t: CardKitCardTranslator) {
  const translated = t.raw('mockData.DISCUSSION_POLLING_OPTIONS') as Array<{ label: string; votes: number }>;

  return translated.map((option, index) => ({
    id: POLL_OPTION_IDS[index],
    label: option.label,
    votes: option.votes,
    selected: index === 0,
  }));
}
