import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export const LISTINGS_PAGE_SCROLL = {
  scrollSpeedPxPerSec: 120,
  minDurationSec: 3.5,
} as const;

const THUMB_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 55%, #ca8a04 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
  'linear-gradient(160deg, #fff7ed 0%, #fdba74 55%, #c2410c 100%)',
] as const;

export function getBreadcrumb(t: CardKitTranslator): string[] {
  return t.raw('mockData.BREADCRUMB') as string[];
}

export function getMockProduct(t: CardKitTranslator) {
  const product = t.raw('mockData.MOCK_PRODUCT') as {
    title: string;
    price: string;
    currency: string;
    category: string;
    description: string;
    origin: string;
    originFlag: string;
    size: string;
    availability: string;
    market: string;
    seller: {
      name: string;
      rating: string;
      reviewCount: string;
    };
  };

  return {
    title: product.title,
    price: product.price,
    currency: product.currency,
    category: product.category,
    description: product.description,
    origin: product.origin,
    originFlag: product.originFlag,
    size: product.size,
    availability: product.availability,
    market: product.market,
    imageGradient: 'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
    thumbGradients: THUMB_GRADIENTS,
    seller: {
      name: product.seller.name,
      rating: Number(product.seller.rating),
      reviewCount: Number(product.seller.reviewCount),
      logoGradient: 'linear-gradient(135deg, #c4763a 0%, #714a28 100%)',
    },
  };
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
