import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type ProofStatus = 'under review' | 'verified' | 'needs update';

export type ProofItemMock = {
  ticker: string;
  submittedAt: string;
  status: ProofStatus;
};

const RECENT_PROOFS_STRUCTURAL: Array<{ ticker: string }> = [
  { ticker: 'AAPL' },
  { ticker: 'NVDA' },
  { ticker: 'TSLA' },
];

export function getRecentProofs(t: CardKitCardTranslator): ProofItemMock[] {
  const translated = t.raw('mockData.RECENT_PROOFS') as Array<{ submittedAt: string; status: ProofStatus }>;

  return RECENT_PROOFS_STRUCTURAL.map((item, index) => ({
    ticker: item.ticker,
    ...translated[index],
  }));
}

export function getProofKpi(t: CardKitCardTranslator) {
  return t.raw('mockData.PROOF_KPI') as { verified: number; pending: number };
}

export function getProofFormDefaults(t: CardKitCardTranslator) {
  return t.raw('mockData.PROOF_FORM_DEFAULTS') as { ticker: string };
}
