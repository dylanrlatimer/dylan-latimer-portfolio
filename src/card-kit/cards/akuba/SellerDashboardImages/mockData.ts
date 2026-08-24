import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export const IMAGE_SLOT_COUNT = 7;

export function getCopy(t: CardKitTranslator) {
  return t.raw('mockData.COPY') as {
    title: string;
    hint: string;
    addMore: string;
    primary: string;
  };
}

const MOCK_IMAGE_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
  'linear-gradient(160deg, #d6d3d1 0%, #78716c 50%, #292524 100%)',
  'linear-gradient(160deg, #fecdd3 0%, #fb7185 45%, #be123c 100%)',
  'linear-gradient(160deg, #fde68a 0%, #d97706 50%, #78350f 100%)',
  'linear-gradient(160deg, #ddd6fe 0%, #8b5cf6 45%, #4c1d95 100%)',
] as const;

const MOCK_IMAGE_IDS = ['img-1', 'img-2', 'img-3', 'img-4', 'img-5', 'img-6', 'img-7'] as const;

export function getMockImages(t: CardKitTranslator) {
  void t;
  return MOCK_IMAGE_IDS.map((id, index) => ({
    id,
    gradient: MOCK_IMAGE_GRADIENTS[index],
  }));
}
