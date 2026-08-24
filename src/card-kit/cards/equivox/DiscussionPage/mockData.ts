import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type DiscussionGhostVariant = 'First' | 'Second' | 'Reply';

export const DISCUSSION_PAGE_POST_USER_ID = '4286c650-276e-4d65-8d24-a14bbf275179';
export const DISCUSSION_PAGE_REPLY_USER_ID = 'd764c86c-3cc9-4b87-99fc-39727976c0e0';

export const DISCUSSION_PAGE_THREAD_USER_IDS = [
  '549b82be-b7b9-4921-b2cb-ad464430fcc1',
  'eb3dd27e-76d7-49e2-bca0-62e805d81b01',
  'ce749565-56e1-4535-952a-0e15128cc0d2',
] as const;

export const DISCUSSION_PAGE_POST_GHOST_WIDTHS = ['98%', '85%', '72%', '55%'] as const;

export const DISCUSSION_PAGE_THREAD_GHOST_WIDTHS: Record<DiscussionGhostVariant, readonly string[]> = {
  First: ['72%', '38%'],
  Second: ['65%'],
  Reply: ['88%', '25%'],
};

type ThreadStructural = {
  userId: string;
  hasReplies?: boolean;
  ghostVariant: DiscussionGhostVariant;
};

const DISCUSSION_PAGE_THREAD_STRUCTURAL: ThreadStructural[] = [
  { userId: DISCUSSION_PAGE_THREAD_USER_IDS[0], hasReplies: true, ghostVariant: 'First' },
  { userId: DISCUSSION_PAGE_THREAD_USER_IDS[1], hasReplies: false, ghostVariant: 'Second' },
];

type TranslatedThread = {
  username: string;
  timeAgo: string;
  likeCount: number;
  hasReplies?: boolean;
};

export function getDiscussionPageThreads(t: CardKitCardTranslator) {
  const translated = t.raw('mockData.DISCUSSION_PAGE_THREADS') as TranslatedThread[];

  return DISCUSSION_PAGE_THREAD_STRUCTURAL.map((structural, index) => ({
    ...structural,
    ...translated[index],
  }));
}
