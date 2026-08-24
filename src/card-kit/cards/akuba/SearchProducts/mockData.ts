import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';
import type { MockSearchProduct } from '../_shared/SearchMocks';

const PRODUCT_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
  'linear-gradient(160deg, #fff7ed 0%, #fdba74 55%, #c2410c 100%)',
  'linear-gradient(160deg, #1b2026 0%, #5f554d 50%, #8a7b70 100%)',
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 100%)',
  'linear-gradient(160deg, #bc6c25 0%, #dda15e 50%, #fef3c7 100%)',
  'linear-gradient(160deg, #606c38 0%, #dda15e 55%, #f5eadf 100%)',
] as const;

export function getSearchQuery(t: CardKitTranslator): string {
  return t('mockData.SEARCH_QUERY');
}

export function getResultCount(t: CardKitTranslator): string {
  return t('mockData.RESULT_COUNT');
}

export function getFilterPills(t: CardKitTranslator): string[] {
  return t.raw('mockData.FILTER_PILLS') as string[];
}

export function getSortLabel(t: CardKitTranslator): string {
  return t('mockData.SORT_LABEL');
}

export function getActiveChip(t: CardKitTranslator): string {
  return t('mockData.ACTIVE_CHIP');
}

export function getSearchProducts(t: CardKitTranslator): MockSearchProduct[] {
  const items = t.raw('mockData.SEARCH_PRODUCTS.items') as Array<{ title: string; price: string }>;

  return items.map((item, index) => ({
    id: `product-${index + 1}`,
    title: item.title,
    price: item.price,
    imageGradient: PRODUCT_GRADIENTS[index],
  }));
}

export const PAGINATION = {
  currentPage: 1,
  totalPages: 5,
} as const;
