import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export type MockCategory = {
  id: string;
  name: string;
  description: string;
  imageGradient: string;
};

const CATEGORY_IDS = [
  'african-groceries',
  'spices-and-ingredients',
  'prepared-food',
  'african-arts-and-crafts',
  'beauty-and-wellness',
  'fashion-and-accessories',
] as const;

const CATEGORY_GRADIENTS = [
  'linear-gradient(145deg, #c4763a 0%, #8b4513 45%, #3d2817 100%)',
  'linear-gradient(145deg, #bc6c25 0%, #dda15e 40%, #5a3a1e 100%)',
  'linear-gradient(145deg, #606c38 0%, #283618 55%, #1b2026 100%)',
  'linear-gradient(145deg, #9d174d 0%, #f472b6 35%, #4a044e 100%)',
  'linear-gradient(145deg, #f5eadf 0%, #d7bda8 35%, #ab653e 100%)',
  'linear-gradient(145deg, #1b4332 0%, #ffd166 42%, #e76f51 100%)',
] as const;

export function getCategoriesPageTitle(t: CardKitTranslator): string {
  return t('mockData.CATEGORIES_PAGE_TITLE');
}

export function getMockCategories(t: CardKitTranslator): MockCategory[] {
  const items = t.raw('mockData.MOCK_CATEGORIES.items') as Array<{ name: string; description: string }>;

  return items.map((item, index) => ({
    id: CATEGORY_IDS[index],
    name: item.name,
    description: item.description,
    imageGradient: CATEGORY_GRADIENTS[index],
  }));
}

export const CATEGORIES_PAGINATION = {
  currentPage: 1,
  totalPages: 5,
} as const;
