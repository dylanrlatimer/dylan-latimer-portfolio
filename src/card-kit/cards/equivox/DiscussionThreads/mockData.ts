import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type DiscussionThreadGhostTone = 'Root' | 'Dense' | 'Short' | 'Tiny';

export type DiscussionThreadNode = {
  id: string;
  userId: string;
  username: string;
  timeAgo: string;
  likeCount: number;
  ghostTone?: DiscussionThreadGhostTone;
  showComposer?: boolean;
  replies?: DiscussionThreadNode[];
};

type ThreadStructural = {
  id: string;
  userId: string;
  ghostTone: DiscussionThreadGhostTone;
  showComposer?: boolean;
  replies?: ThreadStructural[];
};

const DISCUSSION_THREADS_TREE_STRUCTURAL: ThreadStructural[] = [
  {
    id: 'root-1',
    userId: '91d9f0b9-56f7-4028-9ea7-9753b3138f79',
    ghostTone: 'Root',
    replies: [
      {
        id: 'root-1-reply-1',
        userId: '5e16e4b2-27a9-4e7c-b421-6f5fed6e2f4f',
        ghostTone: 'Dense',
        replies: [
          {
            id: 'root-1-reply-1-a',
            userId: '32ea2b82-021f-4404-abac-e9ce5f4d20ef',
            ghostTone: 'Short',
            replies: [
              {
                id: 'root-1-reply-1-a-i',
                userId: '0c3837ba-7843-435b-b11f-cf95a8812f95',
                ghostTone: 'Tiny',
                showComposer: true,
                replies: [
                  {
                    id: 'root-1-reply-1-a-i-z',
                    userId: 'f07654b1-2272-4500-9b9d-a58ef9cab10f',
                    ghostTone: 'Short',
                  },
                ],
              },
            ],
          },
          {
            id: 'root-1-reply-1-b',
            userId: '8d63647e-1338-4488-aeb6-1a8e0fb9f3eb',
            ghostTone: 'Tiny',
          },
        ],
      },
      {
        id: 'root-1-reply-2',
        userId: 'e9d965aa-4bb7-4f29-9c2a-7f2c35045b98',
        ghostTone: 'Dense',
      },
    ],
  },
];

type TranslatedThreadNode = {
  username: string;
  timeAgo: string;
  likeCount: number;
  showComposer?: boolean;
  replies?: TranslatedThreadNode[];
};

function mergeDiscussionThreadTrees(structural: ThreadStructural[], translated: TranslatedThreadNode[]): DiscussionThreadNode[] {
  return structural.map((node, index) => {
    const tr = translated[index];
    return {
      id: node.id,
      userId: node.userId,
      username: tr.username,
      timeAgo: tr.timeAgo,
      likeCount: tr.likeCount,
      ghostTone: node.ghostTone,
      showComposer: tr.showComposer ?? node.showComposer,
      replies: node.replies && tr.replies ? mergeDiscussionThreadTrees(node.replies, tr.replies) : undefined,
    };
  });
}

export function getDiscussionThreadsTree(t: CardKitCardTranslator): DiscussionThreadNode[] {
  const translated = t.raw('mockData.DISCUSSION_THREADS_TREE') as TranslatedThreadNode[];
  return mergeDiscussionThreadTrees(DISCUSSION_THREADS_TREE_STRUCTURAL, translated);
}

export const DISCUSSION_THREADS_GHOST_WIDTHS: Record<DiscussionThreadGhostTone, readonly string[]> = {
  Root: ['96%', '76%', '58%'],
  Dense: ['90%', '70%', '47%'],
  Short: ['78%', '36%'],
  Tiny: ['64%'],
};
