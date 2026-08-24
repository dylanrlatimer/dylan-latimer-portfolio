import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export type MockFeaturedSeller = {
  id: string;
  businessName: string;
  market: string;
  productCount: number;
  bannerGradient: string;
  logoGradient: string;
  rating: string;
};

export type MockFeaturedProduct = {
  id: string;
  title: string;
  price: string;
  imageGradient: string;
};

const FEATURED_SELLER_GRADIENTS = [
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
] as const;

const FEATURED_PRODUCT_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #bc6c25 0%, #dda15e 50%, #fef3c7 100%)',
  'linear-gradient(160deg, #606c38 0%, #dda15e 55%, #f5eadf 100%)',
  'linear-gradient(160deg, #9d174d 0%, #f472b6 45%, #fce7f3 100%)',
  'linear-gradient(160deg, #1b4332 0%, #ffd166 40%, #e76f51 100%)',
  'linear-gradient(160deg, #1b2026 0%, #5f554d 50%, #8a7b70 100%)',
  'linear-gradient(160deg, #ca8a04 0%, #eab308 50%, #fef9c3 100%)',
  'linear-gradient(160deg, #7c3aed 0%, #c084fc 45%, #f5eadf 100%)',
] as const;

export function getFeaturedSellers(t: CardKitTranslator): MockFeaturedSeller[] {
  const items = t.raw('mockData.FEATURED_SELLERS.items') as Array<{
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
    ...FEATURED_SELLER_GRADIENTS[index],
  }));
}

export function getFeaturedProducts(t: CardKitTranslator): MockFeaturedProduct[] {
  const items = t.raw('mockData.FEATURED_PRODUCTS.items') as Array<{ title: string; price: string }>;

  return items.map((item, index) => ({
    id: `product-${index + 1}`,
    title: item.title,
    price: item.price,
    imageGradient: FEATURED_PRODUCT_GRADIENTS[index],
  }));
}

export const MARQUEE = {
  scrollSpeedPxPerSec: 40,
} as const;
