import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

/**
 * Hardcoded exhibit data for the Plaid institution picker mock.
 *
 * Logo paths point at host-app public assets (`/public/images/*`). When transplanting
 * this card to another codebase, copy those image files or swap paths here.
 */
export type PlaidInstitutionMock = {
  name: string;
  subtitle: string;
  logo: string;
};

const PLAID_INSTITUTION_LOGOS = [
  '/images/fidelity.webp',
  '/images/schwab.webp',
  '/images/ibkr.webp',
  '/images/robinhood.webp',
  '/images/ws.webp',
] as const;

export function getPlaidInstitutions(t: CardKitCardTranslator): PlaidInstitutionMock[] {
  const translated = t.raw('mockData.PLAID_INSTITUTIONS') as Array<{ name: string; subtitle: string }>;

  return translated.map((institution, index) => ({
    ...institution,
    logo: PLAID_INSTITUTION_LOGOS[index],
  }));
}
