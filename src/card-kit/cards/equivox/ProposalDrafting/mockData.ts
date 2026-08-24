import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type ProposalDraft = {
  id: string;
  userId: string;
  author: string;
  votes: number;
  createdAt: string;
  title?: string;
  isTop?: boolean;
};

const PROPOSAL_DRAFTING_DRAFT_STRUCTURAL = [
  { id: 'draft-1', userId: '8d8c5cd8-8f01-441f-8f1d-cf2ce8dc5a0e', isTop: true },
  { id: 'draft-2', userId: '634caeb2-20d2-4593-a8b7-39f9ade36107' },
] as const;

export const PROPOSAL_DRAFTING_IDEA_GHOST_WIDTHS = ['97%', '84%', '56%'] as const;

export function getProposalDraftingDrafts(t: CardKitCardTranslator): ProposalDraft[] {
  const translated = t.raw('mockData.PROPOSAL_DRAFTING_DRAFTS') as Array<{
    author: string;
    votes: number;
    createdAt: string;
    title: string;
    isTop?: boolean;
  }>;

  return PROPOSAL_DRAFTING_DRAFT_STRUCTURAL.map((structural, index) => ({
    ...structural,
    ...translated[index],
  }));
}
