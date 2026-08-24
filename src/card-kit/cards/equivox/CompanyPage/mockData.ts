import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export function getCompanyPageInfo(t: CardKitCardTranslator) {
  return t.raw('mockData.COMPANY_PAGE_INFO') as { ticker: string; name: string; logoLetter: string; price: string };
}

export function getCompanyPageKpis(t: CardKitCardTranslator) {
  return t.raw('mockData.COMPANY_PAGE_KPIS') as Array<{ label: string; value: string; spaced?: boolean }>;
}

export function getCompanyPageTabs(t: CardKitCardTranslator) {
  return t.raw('mockData.COMPANY_PAGE_TABS') as string[];
}

export function getCompanyPageTimeframes(t: CardKitCardTranslator) {
  return t.raw('mockData.COMPANY_PAGE_TIMEFRAMES') as string[];
}

export function getCompanyPageNews(t: CardKitCardTranslator) {
  return t.raw('mockData.COMPANY_PAGE_NEWS') as string[];
}

export function getCompanyPageOwnership(t: CardKitCardTranslator) {
  return t.raw('mockData.COMPANY_PAGE_OWNERSHIP') as Array<{ type: string; percentage: string; description: string }>;
}
