import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';
import type { AdminFormBuilderAnimationOptions, FormField } from '../_shared/useAdminFormBuilderAnimation';

export const ANIMATION_OPTIONS: AdminFormBuilderAnimationOptions = {
  scrollLeadPauseMs: 150,
};

export function getBuilderMeta(t: CardKitTranslator) {
  return t.raw('mockData.BUILDER_META') as { title: string; subtitle: string };
}

const MARKET_IDS = ['ottawa', 'toronto', 'montreal', 'vancouver'] as const;

export function getMockMarkets(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_MARKETS') as {
    items: Array<{
      name: string;
      slug: string;
      isActive: boolean;
      isDefault: boolean;
      sellerCount: string;
    }>;
  };

  return raw.items.map((market, index) => ({
    id: MARKET_IDS[index],
    name: market.name,
    slug: market.slug,
    isActive: market.isActive,
    isDefault: market.isDefault,
    sellerCount: Number(market.sellerCount),
  }));
}

export function getListingCount(t: CardKitTranslator) {
  return t.raw('mockData.LISTING_COUNT') as string;
}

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

  const textFields = raw.items.slice(0, 4).map((field, index) => {
    const ids = ['nameEn', 'nameFr', 'slug', 'regionLabel'] as const;
    const required = index < 3;

    return {
      id: ids[index],
      kind: 'text' as const,
      label: field.label!,
      value: field.value!,
      ...(required ? { required: true } : { optional: true }),
    };
  });

  const visibility = raw.items[4];
  const defaultMarket = raw.items[5];

  return [
    ...textFields,
    {
      id: 'isActive',
      kind: 'toggle',
      title: visibility.title!,
      hintOn: visibility.hintOn!,
      hintOff: visibility.hintOff!,
      value: true,
    },
    {
      id: 'isDefault',
      kind: 'toggle',
      title: defaultMarket.title!,
      hintOn: defaultMarket.hintOn!,
      hintOff: defaultMarket.hintOff!,
      value: false,
    },
  ];
}
