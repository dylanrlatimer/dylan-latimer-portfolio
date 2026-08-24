import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type AuthProfilePost = {
  id: string;
  username: string;
  userId: string;
  timeAgo: string;
  lines: number[];
  likes: number;
  replies: number;
};

const AUTH_PROFILE_POST_STRUCTURAL = [
  { id: 'p1', userId: '307b6421-ad06-4693-a4bf-f0a29eb81d2d', lines: [95, 81, 62] },
  { id: 'p2', userId: '307b6421-ad06-4693-a4bf-f0a29eb81d2d', lines: [88, 70, 54, 42] },
  { id: 'p3', userId: '307b6421-ad06-4693-a4bf-f0a29eb81d2d', lines: [92, 67] },
] as const;

export function getAuthProfileUser(t: CardKitCardTranslator) {
  const translated = t.raw('mockData.AUTH_PROFILE_USER') as { username: string; displayName: string; bio: string };
  return {
    userId: '307b6421-ad06-4693-a4bf-f0a29eb81d2d',
    ...translated,
  };
}

export function getAuthProfilePosts(t: CardKitCardTranslator): AuthProfilePost[] {
  const translated = t.raw('mockData.AUTH_PROFILE_POSTS') as Array<{
    username: string;
    timeAgo: string;
    likes: number;
    replies: number;
  }>;

  return AUTH_PROFILE_POST_STRUCTURAL.map((structural, index) => ({
    id: structural.id,
    userId: structural.userId,
    lines: [...structural.lines],
    ...translated[index],
  }));
}
