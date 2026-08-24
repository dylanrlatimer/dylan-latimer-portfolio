'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { PlaidIcon, SearchIcon } from '../../../icons/equivox';
import { EquivoxShell3D } from '../../../projects/shells';
import { config } from './config';
import { getPlaidInstitutions } from './mockData';
import styles from './HoldingsPlaidCard3D.module.css';

/** Small UI chrome used only by this card — fine to colocate instead of promoting to icons/. */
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

export default function HoldingsPlaidCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'holdings-plaid');
  const institutions = getPlaidInstitutions(t);

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <div className={styles.plaidModal} aria-hidden>
          <div className={styles.modalHeader}>
            <div className={styles.headerCenter}>
              <PlaidIcon width={54} height={22} className={styles.plaidLogo} />
            </div>
            <button type='button' className={styles.closeButton} tabIndex={-1} aria-hidden>
              <CloseIcon className={styles.closeIcon} />
            </button>
          </div>

          <div className={styles.progressBar}>
            <div className={`${styles.progressSegment} ${styles.progressComplete}`} />
            <div className={`${styles.progressSegment} ${styles.progressPartial}`} />
            <div className={styles.progressSegment} />
          </div>

          <div className={styles.modalContent}>
            <h2 className={styles.title}>{t('HoldingsPlaidCard3D.title')}</h2>

            <div className={styles.searchBar}>
              <SearchIcon width={14} height={14} className={styles.searchIcon} />
              <div className={styles.searchInput} aria-hidden>
                <span className={styles.searchInputMockText}>{t('HoldingsPlaidCard3D.searchInput')}</span>
              </div>
            </div>

            <div className={styles.institutionsList}>
              {institutions.map((institution) => (
                <button key={institution.name} type='button' className={styles.institutionItem} tabIndex={-1} aria-hidden>
                  <div className={styles.institutionLogo}>
                    <img src={institution.logo} alt='' width={28} height={28} className={styles.logoImage} />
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
    </EquivoxShell3D>
  );
}
