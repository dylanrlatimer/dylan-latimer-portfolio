import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export type FilterCategory = {
  id: string;
  name: string;
  selected: boolean;
};

export type FilterAvailability = {
  id: string;
  label: string;
  checked: boolean;
};

export type FilterOrigin = {
  code: string;
  name: string;
  flag: string;
  selected: boolean;
};

export type FilterMarket = {
  id: string;
  name: string;
  selected: boolean;
};

export type FilterSortOption = {
  id: string;
  label: string;
  selected: boolean;
};

const CATEGORY_IDS = ['beauty', 'food', 'home', 'fashion'] as const;
const AVAILABILITY_IDS = ['available', 'low_stock', 'temporarily_unavailable'] as const;
const ORIGIN_CODES = ['GH', 'NG', 'SN', 'CI'] as const;
const MARKET_IDS = ['all', 'gta', 'ottawa', 'montreal'] as const;
const SORT_IDS = ['relevance', 'price_asc', 'price_desc'] as const;

export function getCategories(t: CardKitTranslator): FilterCategory[] {
  const items = t.raw('mockData.CATEGORIES.items') as Array<{ name: string; selected: boolean }>;

  return items.map((item, index) => ({
    id: CATEGORY_IDS[index],
    name: item.name,
    selected: item.selected,
  }));
}

export const PRICE = {
  min: '',
  max: '',
  fixedPrice: true,
  contactForPrice: true,
} as const;

export function getAvailability(t: CardKitTranslator): FilterAvailability[] {
  const items = t.raw('mockData.AVAILABILITY.items') as Array<{ label: string; checked: boolean }>;

  return items.map((item, index) => ({
    id: AVAILABILITY_IDS[index],
    label: item.label,
    checked: item.checked,
  }));
}

export function getSelectedOrigin(t: CardKitTranslator) {
  const origin = t.raw('mockData.SELECTED_ORIGIN') as { name: string; flag: string };

  return {
    code: 'GH',
    name: origin.name,
    flag: origin.flag,
  };
}

export function getOriginOptions(t: CardKitTranslator): FilterOrigin[] {
  const items = t.raw('mockData.ORIGIN_OPTIONS.items') as Array<{ name: string; flag: string; selected: boolean }>;

  return items.map((item, index) => ({
    code: ORIGIN_CODES[index],
    name: item.name,
    flag: item.flag,
    selected: item.selected,
  }));
}

export function getMarkets(t: CardKitTranslator): FilterMarket[] {
  const items = t.raw('mockData.MARKETS.items') as Array<{ name: string; selected: boolean }>;

  return items.map((item, index) => ({
    id: MARKET_IDS[index],
    name: item.name,
    selected: item.selected,
  }));
}

export function getSortOptions(t: CardKitTranslator): FilterSortOption[] {
  const items = t.raw('mockData.SORT_OPTIONS.items') as Array<{ label: string; selected: boolean }>;

  return items.map((item, index) => ({
    id: SORT_IDS[index],
    label: item.label,
    selected: item.selected,
  }));
}
