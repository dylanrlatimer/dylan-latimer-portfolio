import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type DiscussionPollOptionMock = {
  id: string;
  label: string;
  votes: number;
  selected?: boolean;
};

export type MockDiscussionPost = {
  id: string;
  type: 'discussion';
  userId: string;
  username: string;
  timeAgo: string;
  bodyWidths: number[];
  likeCount: number;
  replyCount: number;
  mediaCount?: number;
  pollOptions?: DiscussionPollOptionMock[];
};

export type MockProposalPost = {
  id: string;
  type: 'proposal';
  userId: string;
  username: string;
  timeAgo: string;
  title: string;
  bodyWidths: number[];
  likeCount: number;
  replyCount: number;
};

export type TimelinePostMock = MockDiscussionPost | MockProposalPost;

type TimelinePostStructural = {
  id: string;
  type: 'discussion' | 'proposal';
  userId: string;
  bodyWidths: number[];
  mediaCount?: number;
  pollOptionIds?: string[];
  title?: string;
};

const TIMELINE_POST_STRUCTURAL: TimelinePostStructural[] = [
  { id: 'd1', type: 'discussion', userId: '307b6421-ad06-4693-a4bf-f0a29eb81d2d', bodyWidths: [90, 66, 44] },
  { id: 'd2', type: 'discussion', userId: 'e61710a2-0cf3-4e49-ab23-9a7dec46a405', bodyWidths: [92, 60], mediaCount: 4 },
  {
    id: 'd3',
    type: 'discussion',
    userId: 'f0b7a4d1-9a2d-4e1d-8f22-0c4d3b0c1111',
    bodyWidths: [88, 53],
    pollOptionIds: ['p1', 'p2', 'p3'],
  },
  {
    id: 'd4',
    type: 'discussion',
    userId: 'c1d2e3f4-a5b6-47c8-9d01-23456789abcd',
    bodyWidths: [94, 70, 42],
    mediaCount: 3,
    pollOptionIds: ['q1', 'q2', 'q3'],
  },
  {
    id: 'pr1',
    type: 'proposal',
    userId: '0bba9daf-6477-4f2a-b764-34dd25ebea10',
    bodyWidths: [93, 71, 45],
    title: 'placeholder',
  },
  { id: 'd5', type: 'discussion', userId: '549b82be-b7b9-4921-b2cb-ad464430fcc1', bodyWidths: [86, 70], mediaCount: 2 },
  { id: 'd6', type: 'discussion', userId: 'eb3dd27e-76d7-49e2-bca0-62e805d81b01', bodyWidths: [90, 74, 58, 38] },
  {
    id: 'pr2',
    type: 'proposal',
    userId: '91d9f0b9-56f7-4028-9ea7-9753b3138f79',
    bodyWidths: [90, 62],
    title: 'placeholder',
  },
  { id: 'd7', type: 'discussion', userId: 'ce749565-56e1-4535-952a-0e15128cc0d2', bodyWidths: [87, 54], mediaCount: 5 },
  {
    id: 'd8',
    type: 'discussion',
    userId: 'd764c86c-3cc9-4b87-99fc-39727976c0e0',
    bodyWidths: [91, 67, 47],
    pollOptionIds: ['z1', 'z2', 'z3'],
  },
];

type TranslatedTimelinePost = {
  username: string;
  timeAgo: string;
  type: 'discussion' | 'proposal';
  likeCount: number;
  replyCount: number;
  mediaCount?: number;
  title?: string;
  pollOptions?: Array<{ label: string; votes: number }>;
};

export function getTimelineMockPosts(t: CardKitCardTranslator): TimelinePostMock[] {
  const translated = t.raw('mockData.TIMELINE_MOCK_POSTS') as TranslatedTimelinePost[];

  return TIMELINE_POST_STRUCTURAL.map((structural, index) => {
    const tr = translated[index];

    if (structural.type === 'proposal') {
      return {
        id: structural.id,
        type: 'proposal',
        userId: structural.userId,
        username: tr.username,
        timeAgo: tr.timeAgo,
        title: tr.title ?? '',
        bodyWidths: structural.bodyWidths,
        likeCount: tr.likeCount,
        replyCount: tr.replyCount,
      };
    }

    const post: MockDiscussionPost = {
      id: structural.id,
      type: 'discussion',
      userId: structural.userId,
      username: tr.username,
      timeAgo: tr.timeAgo,
      bodyWidths: structural.bodyWidths,
      likeCount: tr.likeCount,
      replyCount: tr.replyCount,
      mediaCount: structural.mediaCount,
    };

    if (structural.pollOptionIds && tr.pollOptions) {
      post.pollOptions = structural.pollOptionIds.map((id, pollIndex) => ({
        id,
        label: tr.pollOptions![pollIndex].label,
        votes: tr.pollOptions![pollIndex].votes,
        selected: pollIndex === 0,
      }));
    }

    return post;
  });
}

export const TIMELINE_HEADER_PROFILE_USER_ID = '1dc8c28a-f4a2-4404-be9b-a409e2950918';

export function getTimelineFeedConstants(t: CardKitCardTranslator) {
  const translated = t.raw('mockData.TIMELINE_FEED_CONSTANTS') as { notificationBadgeCount: number };
  return {
    minPostsInLoop: 9,
    scrollSpeedPxPerSec: 90,
    notificationBadgeCount: translated.notificationBadgeCount,
  };
}

export const TIMELINE_MEDIA_GRADIENTS = [
  'linear-gradient(135deg, #5f47d6, #2ea5ff)',
  'linear-gradient(135deg, #f59e0b, #ef4444)',
  'linear-gradient(135deg, #10b981, #0ea5e9)',
  'linear-gradient(135deg, #f43f5e, #8b5cf6)',
  'linear-gradient(135deg, #6366f1, #ec4899)',
  'linear-gradient(135deg, #06b6d4, #14b8a6)',
  'linear-gradient(135deg, #f97316, #eab308)',
] as const;

export function buildTimelinePostLoop(posts: TimelinePostMock[], minPostsInLoop = 9): TimelinePostMock[] {
  if (posts.length === 0) return [];

  const repeatCount = Math.max(1, Math.ceil(minPostsInLoop / posts.length));

  return Array.from({ length: repeatCount }).flatMap((_, repeatIndex) =>
    posts.map((post) => ({
      ...post,
      id: `${post.id}-r${repeatIndex}`,
    })),
  );
}
