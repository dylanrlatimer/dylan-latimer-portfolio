import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export const ANIMATION = {
  charMs: 21,
  charsPerTick: 1,
  cardSelectMs: 360,
  imageTileMs: 420,
  toggleMs: 400,
  bottomPauseMs: 900,
  scrollUpMs: 650,
  scrollCatchUpMs: 450,
  fadeMs: 180,
  scrollPxPerSec: 90,
  imagesLeadPauseMs: 450,
  imagesLeadMaxWaitMs: 2000,
  imagesLeadScrollPaddingPx: 36,
  imagesLeadSettleMs: 100,
} as const;

export function getBuilderMeta(t: CardKitTranslator) {
  return t.raw('mockData.BUILDER_META') as { title: string; subtitle: string };
}

const PRODUCT_IDS = ['raw-shea', 'body-cream', 'black-soap', 'lip-balm'] as const;

const PRODUCT_IMAGE_GRADIENTS = [
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
  'linear-gradient(160deg, #d6d3d1 0%, #78716c 50%, #292524 100%)',
  'linear-gradient(160deg, #fecdd3 0%, #fb7185 45%, #be123c 100%)',
] as const;

export function getMockProducts(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_PRODUCTS') as {
    items: Array<{ title: string; category: string; price: string; status: string }>;
  };

  return raw.items.map((product, index) => ({
    id: PRODUCT_IDS[index],
    title: product.title,
    category: product.category,
    price: product.price,
    imageGradient: PRODUCT_IMAGE_GRADIENTS[index],
    status: 'visible' as const,
  }));
}

export function getListingCount(t: CardKitTranslator) {
  return t.raw('mockData.LISTING_COUNT') as string;
}

const FORM_FIELD_IDS = ['title', 'categoryId', 'priceAmount', 'description', 'originCountryCode', 'productSize'] as const;

const FORM_FIELD_KINDS = ['text', 'select', 'text', 'textarea', 'select', 'text'] as const;

const FORM_FIELD_FLAGS = [
  { required: true },
  { required: true },
  { required: true },
  { optional: true },
  { optional: true },
  { optional: true },
] as const;

export const IMAGE_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
] as const;

const AVAILABILITY_IDS = ['available', 'low_stock', 'temporarily_unavailable'] as const;

export function getAvailabilityOptions(t: CardKitTranslator) {
  const raw = t.raw('mockData.AVAILABILITY_OPTIONS') as {
    items: Array<{ label: string; description: string }>;
  };

  return raw.items.map((option, index) => ({
    id: AVAILABILITY_IDS[index],
    label: option.label,
    description: option.description,
  }));
}

export function getFormFields(t: CardKitTranslator) {
  const raw = t.raw('mockData.FORM_FIELDS') as {
    items: Array<{ label: string; value: string }>;
  };

  const textFields = raw.items.map((field, index) => {
    const id = FORM_FIELD_IDS[index];
    const kind = FORM_FIELD_KINDS[index];
    const flags = FORM_FIELD_FLAGS[index];

    if (kind === 'textarea') {
      return { id, kind: 'textarea' as const, label: field.label, value: field.value, ...flags };
    }

    return { id, kind: kind as 'text' | 'select', label: field.label, value: field.value, ...flags };
  });

  return [
    ...textFields,
    { id: 'availabilityStatus', kind: 'availability' as const, value: 'available' as const },
    { id: 'images', kind: 'images' as const, count: 3 },
    { id: 'sellerVisibility', kind: 'toggle' as const, value: true },
  ] as const;
}

export type FormField = ReturnType<typeof getFormFields>[number];
