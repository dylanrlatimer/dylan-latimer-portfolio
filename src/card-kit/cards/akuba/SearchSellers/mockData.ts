import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';
import type { MockSearchSeller } from '../_shared/SearchMocks';

const SELLER_GRADIENTS = [
  {
    bannerGradient: 'linear-gradient(135deg, #c4763a 0%, #8b4513 55%, #5a3a1e 100%)',
    logoGradient: 'linear-gradient(145deg, #f5eadf 0%, #d7bda8 100%)',
  },
  {
    bannerGradient: 'linear-gradient(135deg, #2d6a4f 0%, #1b4332 50%, #081c15 100%)',
    logoGradient: 'linear-gradient(145deg, #ffd166 0%, #f4a261 100%)',
  },
  {
    bannerGradient: 'linear-gradient(135deg, #bc6c25 0%, #dda15e 45%, #ab653e 100%)',
    logoGradient: 'linear-gradient(145deg, #fff7ed 0%, #e8d8c9 100%)',
  },
  {
    bannerGradient: 'linear-gradient(135deg, #7c4a2d 0%, #ab653e 40%, #f5eadf 100%)',
    logoGradient: 'linear-gradient(145deg, #efe1d4 0%, #d7bda8 100%)',
  },
  {
    bannerGradient: 'linear-gradient(135deg, #606c38 0%, #283618 60%, #1b2026 100%)',
    logoGradient: 'linear-gradient(145deg, #fef3c7 0%, #d4a373 100%)',
  },
  {
    bannerGradient: 'linear-gradient(135deg, #9d174d 0%, #f472b6 35%, #4a044e 100%)',
    logoGradient: 'linear-gradient(145deg, #fce7f3 0%, #f9a8d4 100%)',
  },
] as const;

export function getSearchQuery(t: CardKitTranslator): string {
  return t('mockData.SEARCH_QUERY');
}

export function getResultCount(t: CardKitTranslator): string {
  return t('mockData.RESULT_COUNT');
}

export function getMarketFilterLabel(t: CardKitTranslator): string {
  return t('mockData.MARKET_FILTER_LABEL');
}

export function getActiveChip(t: CardKitTranslator): string {
  return t('mockData.ACTIVE_CHIP');
}

export function getSearchSellers(t: CardKitTranslator): MockSearchSeller[] {
  const items = t.raw('mockData.SEARCH_SELLERS.items') as Array<{
    businessName: string;
    market: string;
    productCount: string;
    rating: string;
  }>;

  return items.map((item, index) => ({
    id: `seller-${index + 1}`,
    businessName: item.businessName,
    market: item.market,
    productCount: Number(item.productCount),
    rating: item.rating,
    ...SELLER_GRADIENTS[index],
  }));
}

export const PAGINATION = {
  currentPage: 1,
  totalPages: 5,
} as const;
