import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export const PROPOSAL_SUPPORT_CREATOR_ID = '0bba9daf-6477-4f2a-b764-34dd25ebea10';

export const PROPOSAL_SUPPORT_IDEA_GHOST_WIDTHS = ['95%', '82%', '66%'] as const;
export const PROPOSAL_SUPPORT_COMPANY_GHOST_WIDTHS = ['98%', '87%', '74%', '43%'] as const;

export function getProposalSupportStats(t: CardKitCardTranslator) {
  return t.raw('mockData.PROPOSAL_SUPPORT_STATS') as { current: number; goal: number; percent: number };
}

export function getProposalSupportCompany(t: CardKitCardTranslator) {
  return t.raw('mockData.PROPOSAL_SUPPORT_COMPANY') as { ticker: string; name: string; sector: string; industry: string };
}
