import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type AuthAdminMediaItem = {
  id: string;
  type: 'image' | 'video';
  status: 'pending' | 'review' | 'failed' | 'blocked';
  user: string;
};

const AUTH_ADMIN_MEDIA_STRUCTURAL = [
  { id: 'a3f2c91d', type: 'image' as const },
  { id: '7bd1f0aa', type: 'video' as const },
  { id: 'c23f88be', type: 'image' as const },
];

export function getAuthAdminMediaItems(t: CardKitCardTranslator): AuthAdminMediaItem[] {
  const translated = t.raw('mockData.AUTH_ADMIN_MEDIA_ITEMS') as Array<{ status: AuthAdminMediaItem['status']; user: string }>;

  return AUTH_ADMIN_MEDIA_STRUCTURAL.map((item, index) => ({
    ...item,
    ...translated[index],
  }));
}

export function getAuthAdminStats(t: CardKitCardTranslator) {
  return t.raw('mockData.AUTH_ADMIN_STATS') as Array<{ label: string; value: string }>;
}
