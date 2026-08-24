import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export const DETAIL_SCROLL = {
  scrollSpeedPxPerSec: 120,
  minDurationSec: 3.5,
} as const;

const APPLICATION_IDS = ['app-1', 'app-2', 'app-3', 'app-4'] as const;

const APPLICATION_LOGO_GRADIENTS = [
  'linear-gradient(145deg, #ffd166 0%, #f4a261 100%)',
  'linear-gradient(145deg, #34d399 0%, #059669 100%)',
  'linear-gradient(145deg, #f472b6 0%, #be185d 100%)',
  'linear-gradient(145deg, #60a5fa 0%, #1d4ed8 100%)',
] as const;

const SAMPLE_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
  'linear-gradient(160deg, #fff7ed 0%, #fdba74 55%, #c2410c 100%)',
] as const;

export function getFilterTabs(t: CardKitTranslator): string[] {
  return t.raw('mockData.FILTER_TABS') as string[];
}

export function getMockApplications(t: CardKitTranslator) {
  const items = t.raw('mockData.MOCK_APPLICATIONS.items') as Array<{
    businessName: string;
    fullName: string;
    city: string;
    province: string;
    date: string;
  }>;

  return items.map((item, index) => ({
    id: APPLICATION_IDS[index],
    businessName: item.businessName,
    fullName: item.fullName,
    city: item.city,
    province: item.province,
    date: item.date,
    logoGradient: APPLICATION_LOGO_GRADIENTS[index],
    selected: index === 0,
  }));
}

export function getMockDetail(t: CardKitTranslator) {
  const detail = t.raw('mockData.MOCK_DETAIL') as {
    businessName: string;
    fullName: string;
    status: string;
    city: string;
    province: string;
    appliedDate: string;
    email: string;
    phone: string;
    website: string;
    market: string;
    businessType: string;
    operatingDuration: string;
    productsOrServices: string;
    productDescription: string;
    productSources: string[];
    foodSafety: string;
    photosAuthentic: string;
  };

  return {
    ...detail,
    sampleGradients: SAMPLE_GRADIENTS,
    logoGradient: APPLICATION_LOGO_GRADIENTS[0],
  };
}
