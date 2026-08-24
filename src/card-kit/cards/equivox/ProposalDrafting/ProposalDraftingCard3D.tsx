'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { EquivoxShell3D } from '../../../projects/shells';
import { DraftCardMock } from './ProposalDraftingSections';
import { getProposalDraftingDrafts } from './mockData';
import { config } from './config';
import styles from './ProposalDraftingCard3D.module.css';

export default function ProposalDraftingCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'proposal-drafting');
  const drafts = getProposalDraftingDrafts(t);

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.container}>
        <header className={styles.draftingHeader}>
          <div className={styles.draftingHeaderLeft}>
            <div className={styles.titleRow}>
              <h2 className={styles.draftingTitle}>{t('ProposalDraftingCard3D.title')}</h2>
              <div className={styles.timer}>
                <span className={styles.timerIcon} aria-hidden>
                  {t('ProposalDraftingCard3D.timer.icon')}
                </span>
                <span className={styles.timerLabel}>{t('ProposalDraftingCard3D.timer.label')}</span>
                <span className={styles.timerTime}>{t('ProposalDraftingCard3D.timer.time')}</span>
              </div>
            </div>
            <p className={styles.draftingSub}>{t('ProposalDraftingCard3D.subtitle')}</p>
          </div>
        </header>

        <div className={styles.divider} />

        <div className={styles.filterRow}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>{t('ProposalDraftingCard3D.sortByLabel')}</label>
            <div className={styles.filterSelect}>{t('ProposalDraftingCard3D.sortByValue')}</div>
          </div>
          <button className={`btnGradient ${styles.composeBtn}`} type='button' aria-hidden>
            <span className={`btnGradientInner ${styles.composeBtnInner}`}>{t('ProposalDraftingCard3D.composeButton')}</span>
          </button>
        </div>

        <div className={styles.grid}>
          {drafts.map((draft) => (
            <DraftCardMock key={draft.id} draft={draft} />
          ))}
        </div>
      </div>
    </EquivoxShell3D>
  );
}
