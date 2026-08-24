import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export const PROPOSAL_SUBMITTED_GHOST_WIDTHS = ['95%', '88%', '77%', '62%'] as const;
export const PROPOSAL_COMMS_GHOST_WIDTHS = ['94%', '58%'] as const;

export function getProposalSubmissionMetrics(t: CardKitCardTranslator) {
  return t.raw('mockData.PROPOSAL_SUBMISSION_METRICS') as Array<{ label: string; value: string }>;
}

export function getProposalSubmissionTimeline(t: CardKitCardTranslator) {
  return t.raw('mockData.PROPOSAL_SUBMISSION_TIMELINE') as Array<{ title: string; time: string }>;
}
