'use client';

import type { CardMiniProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { PlaidIcon, SearchIcon } from '../../../icons/equivox';
import { EquivoxShellFlat } from '../../../projects/shells';
import { miniConfig } from './miniConfig';
import styles from './HoldingsTeaserCardMini.module.css';

const INSTITUTION_LOGOS = [
  '/images/fidelity.webp',
  '/images/schwab.webp',
  '/images/ibkr.webp',
  '/images/robinhood.webp',
  '/images/ws.webp',
] as const;

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg' className={className} aria-hidden>
      <path d='M18 6L6 18M6 6l12 12' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg' className={className} aria-hidden>
      <path d='M9 18l6-6-6-6' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

export default function HoldingsTeaserCardMini({ animateIn = true }: CardMiniProps) {
  const t = useCardKitCard('equivox', 'holdings-teaser');
  const translated = t.raw('HoldingsTeaserCardMini.institutions') as Array<{ name: string; subtitle: string }>;
  const institutions = translated.map((institution, index) => ({
    ...institution,
    logo: INSTITUTION_LOGOS[index],
  }));

  return (
    <EquivoxShellFlat {...miniConfig} animateIn={animateIn}>
      <div className={styles.container}>
        <div className={`${styles.cardWrapper} ${styles.animatedWrapper}`}>
          <div className={`${styles.modal} ${styles.animatedComponent}`}>
            <div className={styles.modalHeader}>
              <div className={styles.headerCenter}>
                <PlaidIcon width={36} height={15} className={styles.plaidLogo} />
              </div>
              <button type='button' className={styles.closeButton} aria-hidden tabIndex={-1}>
                <CloseIcon className={styles.closeIcon} />
              </button>
            </div>
            <div className={styles.progressBar}>
              <div className={`${styles.progressSegment} ${styles.progressComplete}`} />
              <div className={`${styles.progressSegment} ${styles.progressPartial}`} />
              <div className={styles.progressSegment} />
            </div>

            <div className={styles.modalContent}>
              <h2 className={styles.title}>{t('HoldingsTeaserCardMini.title')}</h2>

              <div className={styles.searchBar}>
                <SearchIcon width={10} height={10} className={styles.searchIcon} />
                <div className={styles.searchInput} aria-hidden>
                  <span className={styles.searchInputMockText}>{t('HoldingsTeaserCardMini.searchInput')}</span>
                </div>
              </div>

              <div className={styles.institutionsList}>
                {institutions.map((institution) => (
                  <button key={institution.name} type='button' className={styles.institutionItem} aria-hidden tabIndex={-1}>
                    <div className={styles.institutionLogo}>
                      <img src={institution.logo} alt='' width={20} height={20} className={styles.logoImage} />
                    </div>
                    <div className={styles.institutionInfo}>
                      <div className={styles.institutionName}>{institution.name}</div>
                      <div className={styles.institutionSubtitle}>{institution.subtitle}</div>
                    </div>
                    <ChevronIcon className={styles.chevronIcon} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </EquivoxShellFlat>
  );
}
