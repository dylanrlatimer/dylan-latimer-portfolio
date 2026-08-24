import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export const ANIMATION = {
  sectionDurationMs: 1800,
  fadeMs: 160,
} as const;

export function getStorefrontSidebar(t: CardKitTranslator) {
  return t.raw('mockData.STOREFRONT_SIDEBAR') as { title: string; description: string };
}

export type StorefrontViewId =
  | 'category-order'
  | 'header-order'
  | 'featured-products'
  | 'featured-sellers'
  | 'stats'
  | 'trust-indicators'
  | 'why-choose-akuba';

const STOREFRONT_VIEW_META: {
  id: StorefrontViewId;
  icon: 'arrowUpDown' | 'layoutList' | 'star' | 'store' | 'barChart' | 'eye' | 'help';
}[] = [
  { id: 'category-order', icon: 'arrowUpDown' },
  { id: 'header-order', icon: 'layoutList' },
  { id: 'featured-products', icon: 'star' },
  { id: 'featured-sellers', icon: 'store' },
  { id: 'stats', icon: 'barChart' },
  { id: 'trust-indicators', icon: 'eye' },
  { id: 'why-choose-akuba', icon: 'help' },
];

export function getStorefrontViews(t: CardKitTranslator) {
  const raw = t.raw('mockData.STOREFRONT_VIEWS') as { items: Array<{ label: string }> };

  return raw.items.map((view, index) => ({
    ...STOREFRONT_VIEW_META[index],
    label: view.label,
  }));
}

const CATEGORY_GRADIENTS = [
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  'linear-gradient(160deg, #ddd6fe 0%, #8b5cf6 45%, #4c1d95 100%)',
] as const;

export function getMockCategories(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_CATEGORIES') as {
    items: Array<{ name: string; slug: string }>;
  };

  return raw.items.map((category, index) => ({
    name: category.name,
    slug: category.slug,
    gradient: CATEGORY_GRADIENTS[index],
  }));
}

const HEADER_HIDDEN_GRADIENT = 'linear-gradient(160deg, #d6d3d1 0%, #78716c 50%, #292524 100%)';

export function getMockHeaderHidden(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_HEADER_HIDDEN') as { items: Array<{ name: string }> };

  return raw.items.map((category) => ({
    name: category.name,
    gradient: HEADER_HIDDEN_GRADIENT,
  }));
}

const FEATURED_PRODUCT_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
] as const;

export function getMockFeaturedProducts(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_FEATURED_PRODUCTS') as {
    items: Array<{ title: string; meta: string }>;
  };

  return raw.items.map((product, index) => ({
    title: product.title,
    meta: product.meta,
    gradient: FEATURED_PRODUCT_GRADIENTS[index],
    visible: true,
  }));
}

const FEATURED_SELLER_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #fecdd3 0%, #fb7185 45%, #be123c 100%)',
] as const;

export function getMockFeaturedSellers(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_FEATURED_SELLERS') as {
    items: Array<{ name: string; location: string; status: string; products: string }>;
  };

  return raw.items.map((seller, index) => ({
    name: seller.name,
    location: seller.location,
    status: seller.status,
    products: Number(seller.products),
    gradient: FEATURED_SELLER_GRADIENTS[index],
  }));
}

export function getMockStats(t: CardKitTranslator) {
  return t.raw('mockData.MOCK_STATS') as {
    title: string;
    description: string;
    vendorCount: string;
    productCount: string;
  };
}

export function getMockTrustIndicators(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_TRUST_INDICATORS') as {
    title: string;
    description: string;
    items: Array<{ label: string; on: boolean }>;
  };

  return raw;
}

export function getMockWhyChoose(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_WHY_CHOOSE') as {
    title: string;
    description: string;
    items: Array<{ label: string; on: boolean }>;
  };

  return raw;
}

export function getViewCopy(t: CardKitTranslator) {
  return t.raw('mockData.VIEW_COPY') as {
    categoryOrder: { title: string; description: string; count: string };
    headerOrder: {
      title: string;
      description: string;
      shownTitle: string;
      shownHint: string;
      hiddenTitle: string;
    };
    featuredProducts: { title: string; description: string; add: string };
    featuredSellers: { title: string; description: string; add: string };
  };
}
