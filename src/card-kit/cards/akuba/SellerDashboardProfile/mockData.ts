import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export const PAGE_SCROLL = {
  scrollSpeedPxPerSec: 120,
  minDurationSec: 3.5,
} as const;

const SIDEBAR_NAV_IDS = ['profile', 'products', 'application'] as const;

export function getMockSidebar(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_SIDEBAR') as {
    dashboardLabel: string;
    businessName: string;
    statusLabel: string;
    navItems: Array<{ label: string; active: boolean }>;
  };

  return {
    dashboardLabel: raw.dashboardLabel,
    businessName: raw.businessName,
    statusLabel: raw.statusLabel,
    status: 'pending' as const,
    navItems: raw.navItems.map((item, index) => ({
      id: SIDEBAR_NAV_IDS[index],
      label: item.label,
      active: item.active,
    })),
  };
}

export function getMockProfile(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_PROFILE') as {
    title: string;
    description: string;
    businessName: string;
    descriptionText: string;
    market: string;
    pendingTitle: string;
    pendingBody: string;
    viewApplicationStatus: string;
  };

  return {
    ...raw,
    bannerGradient: 'linear-gradient(120deg, #f5eadf 0%, #d7bda8 35%, #ab653e 100%)',
    logoGradient: 'linear-gradient(145deg, #ffd166 0%, #f4a261 100%)',
  };
}

const CONTACT_IDS = ['email', 'phone', 'instagram'] as const;

export function getMockContacts(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_CONTACTS') as {
    items: Array<{ type: string; value: string; isPrimary: boolean }>;
  };

  return raw.items.map((contact, index) => ({
    id: CONTACT_IDS[index],
    type: contact.type,
    value: contact.value,
    isPrimary: contact.isPrimary,
  }));
}
