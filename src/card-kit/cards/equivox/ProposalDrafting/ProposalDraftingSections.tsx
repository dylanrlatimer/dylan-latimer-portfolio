'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { HeartIcon } from '../../../icons/equivox';
import { PROPOSAL_DRAFTING_IDEA_GHOST_WIDTHS, type ProposalDraft } from './mockData';
import styles from './ProposalDraftingCard3D.module.css';

export function DraftCardMock({ draft }: { draft: ProposalDraft }) {
  const t = useCardKitCard('equivox', 'proposal-drafting');

  return (
    <article className={`card-alt ${styles.draftCard}`} aria-hidden>
      <div className={styles.creatorRow}>
        <MockAvatar userId={draft.userId} size={48} className={styles.creatorAvatar} />
        <div className={styles.creatorInfo}>
          <div className={styles.creatorLabel}>{t('ProposalDraftingSections.DraftCardMock.draftedByLabel')}</div>
          <span className={`gradientTextLink ${styles.creatorName}`}>@{draft.author}</span>
        </div>

        <div className={styles.metaInfo}>
          <div className={styles.metaLabel}>{t('ProposalDraftingSections.DraftCardMock.votesLabel')}</div>
          <div className={styles.metaValue}>
            <HeartIcon width={14} height={14} />
            {draft.votes}
          </div>
        </div>

        <div className={styles.metaDivider} />

        <div className={styles.metaInfo}>
          <div className={styles.metaLabel}>{t('ProposalDraftingSections.DraftCardMock.createdLabel')}</div>
          <div className={styles.metaValue}>{draft.createdAt}</div>
        </div>
      </div>

      <div className={styles.ideaSection}>
        {draft.isTop && (
          <h3 className={styles.sectionTitle}>
            <span className={styles.topBadge}>{t('ProposalDraftingSections.DraftCardMock.topDraftBadge')}</span>
          </h3>
        )}
        {draft.title && <h4 className={styles.draftTitle}>{draft.title}</h4>}

        <GhostLines widths={[...PROPOSAL_DRAFTING_IDEA_GHOST_WIDTHS]} className={styles.ghostStack} lineClassName={styles.ghostLine} />

        <button type='button' className={styles.readMore} aria-hidden>
          {t('ProposalDraftingSections.DraftCardMock.readMore')}
        </button>

        <div className={styles.actions}>
          <div className={styles.voteGroup}>
            <span className={styles.votePill}>{t('ProposalDraftingSections.DraftCardMock.voteUp')}</span>
            <span className={styles.voteCount}>{draft.votes}</span>
            <span className={styles.votePill}>{t('ProposalDraftingSections.DraftCardMock.voteDown')}</span>
          </div>
          <button type='button' className={styles.variationBtn} aria-hidden>
            {t('ProposalDraftingSections.DraftCardMock.createVariation')}
          </button>
        </div>
      </div>
    </article>
  );
}
