import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export const APPLICATION_LOGO_GRADIENT = 'linear-gradient(145deg, #ffd166 0%, #f4a261 100%)';

export function getMockApplication(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_APPLICATION') as {
    title: string;
    description: string;
    statusLabel: string;
    pendingTitle: string;
    pendingBody: string;
    businessName: string;
    fullName: string;
    city: string;
    province: string;
    submittedDate: string;
    businessType: string;
    operatingDuration: string;
    productsOrServices: string;
    productDescription: string;
    productSources: string[];
  };

  return {
    ...raw,
    logoGradient: APPLICATION_LOGO_GRADIENT,
  };
}
