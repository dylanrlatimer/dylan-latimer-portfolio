import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';
import type { MockSearchProduct } from '../_shared/SearchMocks';

export const LISTINGS_PAGE_SCROLL = {
  scrollSpeedPxPerSec: 120,
  minDurationSec: 3.5,
} as const;

const PRODUCT_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
  'linear-gradient(160deg, #fff7ed 0%, #fdba74 55%, #c2410c 100%)',
  'linear-gradient(160deg, #1b2026 0%, #5f554d 50%, #8a7b70 100%)',
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 100%)',
  'linear-gradient(160deg, #606c38 0%, #283618 100%)',
  'linear-gradient(160deg, #d8f3dc 0%, #52b788 55%, #2d6a4f 100%)',
] as const;

const CONTACT_IDS = ['email', 'phone'] as const;

export function getMockSeller(t: CardKitTranslator) {
  const seller = t.raw('mockData.MOCK_SELLER') as {
    businessName: string;
    market: string;
    rating: string;
    reviewCount: string;
    productCount: string;
    description: string;
    contactMethods: Array<{ label: string; value: string; isPrimary: boolean }>;
  };

  return {
    businessName: seller.businessName,
    market: seller.market,
    rating: Number(seller.rating),
    reviewCount: Number(seller.reviewCount),
    productCount: Number(seller.productCount),
    bannerGradient: 'linear-gradient(135deg, #2d6a4f 0%, #1b4332 50%, #081c15 100%)',
    logoGradient: 'linear-gradient(145deg, #ffd166 0%, #f4a261 100%)',
    description: seller.description,
    contactMethods: seller.contactMethods.map((method, index) => ({
      id: CONTACT_IDS[index],
      label: method.label,
      value: method.value,
      isPrimary: method.isPrimary,
    })),
  };
}

export function getFilterPills(t: CardKitTranslator): string[] {
  return t.raw('mockData.FILTER_PILLS') as string[];
}

export function getSortLabel(t: CardKitTranslator): string {
  return t('mockData.SORT_LABEL');
}

export function getMockProducts(t: CardKitTranslator): MockSearchProduct[] {
  const items = t.raw('mockData.MOCK_PRODUCTS.items') as Array<{ title: string; price: string }>;

  return items.map((item, index) => ({
    id: `p-${index + 1}`,
    title: item.title,
    price: item.price,
    imageGradient: PRODUCT_GRADIENTS[index],
  }));
}

export function getMockReviews(t: CardKitTranslator) {
  const items = t.raw('mockData.MOCK_REVIEWS.items') as Array<{
    name: string;
    date: string;
    rating: string;
    body: string;
  }>;

  return items.map((item, index) => ({
    id: `review-${index + 1}`,
    name: item.name,
    date: item.date,
    rating: Number(item.rating),
    truncated: true,
    body: item.body,
  }));
}

export const PAGINATION = {
  currentPage: 1,
  totalPages: 4,
} as const;
