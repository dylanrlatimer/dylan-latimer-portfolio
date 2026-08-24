'use client';

import { useTranslations } from 'next-intl';
import type { CardKitThemeId } from '@/card-kit/core/contract';

export function useCardKitCard(theme: CardKitThemeId, cardId: string) {
  return useTranslations(`CardKit.${theme}.${cardId}`);
}

export type CardKitCardTranslator = ReturnType<typeof useCardKitCard>;
export type CardKitTranslator = ReturnType<typeof useTranslations>;

/** Display scalars (counts, prices) via raw lookup — avoids t() rejecting numbers or missing ICU vars. */
export function cardKitRawScalar(t: CardKitCardTranslator, key: string): string {
  const value = t.raw(key);
  if (value == null) return '';
  return String(value);
}
