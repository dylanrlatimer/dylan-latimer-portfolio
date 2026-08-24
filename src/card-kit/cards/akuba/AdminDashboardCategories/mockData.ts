import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';
import type { AdminFormBuilderAnimationOptions, FormField } from '../_shared/useAdminFormBuilderAnimation';

export const ANIMATION_OPTIONS: AdminFormBuilderAnimationOptions = {
  coverFillMs: 180,
  coverSettleMs: 180,
};

export function getBuilderMeta(t: CardKitTranslator) {
  return t.raw('mockData.BUILDER_META') as { title: string; subtitle: string };
}

const CATEGORY_IDS = ['food', 'beauty', 'home', 'fashion', 'arts'] as const;

const CATEGORY_IMAGE_GRADIENTS = [
  'linear-gradient(160deg, #fef3c7 0%, #f59e0b 50%, #b45309 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
  'linear-gradient(160deg, #e0f2fe 0%, #38bdf8 50%, #0369a1 100%)',
  null,
  'linear-gradient(160deg, #ede9fe 0%, #a78bfa 50%, #6d28d9 100%)',
] as const;

export function getMockCategories(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_CATEGORIES') as {
    items: Array<{ name: string; slug: string; isActive: boolean; productCount: string }>;
  };

  return raw.items.map((category, index) => ({
    id: CATEGORY_IDS[index],
    name: category.name,
    slug: category.slug,
    isActive: category.isActive,
    productCount: Number(category.productCount),
    imageGradient: CATEGORY_IMAGE_GRADIENTS[index],
  }));
}

export function getListingCount(t: CardKitTranslator) {
  return t.raw('mockData.LISTING_COUNT') as string;
}

export const COVER_GRADIENT = 'linear-gradient(160deg, #ecfdf5 0%, #34d399 45%, #047857 100%)';

export function getFormFields(t: CardKitTranslator): readonly FormField[] {
  const raw = t.raw('mockData.FORM_FIELDS') as {
    items: Array<{
      label?: string;
      value?: string;
      title?: string;
      hintOn?: string;
      hintOff?: string;
    }>;
  };

  const textFields = raw.items.slice(0, 5).map((field, index) => {
    const ids = ['nameEn', 'nameFr', 'descriptionEn', 'descriptionFr', 'slug'] as const;
    const kinds = ['text', 'text', 'textarea', 'textarea', 'text'] as const;
    const required = true;

    if (kinds[index] === 'textarea') {
      return {
        id: ids[index],
        kind: 'textarea' as const,
        label: field.label!,
        value: field.value!,
        required,
      };
    }

    return {
      id: ids[index],
      kind: 'text' as const,
      label: field.label!,
      value: field.value!,
      required,
    };
  });

  const visibility = raw.items[5];

  return [
    { id: 'cover', kind: 'cover', gradient: COVER_GRADIENT },
    ...textFields,
    {
      id: 'isActive',
      kind: 'toggle',
      title: visibility.title!,
      hintOn: visibility.hintOn!,
      hintOff: visibility.hintOff!,
      value: true,
    },
  ];
}
