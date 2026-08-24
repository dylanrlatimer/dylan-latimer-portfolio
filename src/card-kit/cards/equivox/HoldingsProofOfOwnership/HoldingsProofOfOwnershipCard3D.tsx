'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { EquivoxShell3D } from '../../../projects/shells';
import { config } from './config';
import { getProofFormDefaults, getProofKpi, getRecentProofs, type ProofStatus } from './mockData';
import styles from './HoldingsProofOfOwnershipCard3D.module.css';

function statusClass(status: ProofStatus) {
  if (status === 'verified') return styles.statusVerified;
  if (status === 'under review') return styles.statusReview;
  return styles.statusNeedsUpdate;
}

export default function HoldingsProofOfOwnershipCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'holdings-proof');
  const recentProofs = getRecentProofs(t);
  const proofKpi = getProofKpi(t);
  const formDefaults = getProofFormDefaults(t);
  const checklist = t.raw('HoldingsProofOfOwnershipCard3D.submitPanel.checklist') as string[];

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.content}>
        <header className={`${styles.topBar} card`} aria-hidden>
          <div className={styles.topBarLeft}>
            <h3 className={styles.title}>{t('HoldingsProofOfOwnershipCard3D.title')}</h3>
            <p className={styles.subtitle}>{t('HoldingsProofOfOwnershipCard3D.subtitle')}</p>
          </div>
          <div className={styles.kpiPills}>
            <span className={styles.kpiPill}>
              <strong>{proofKpi.verified}</strong> {t('HoldingsProofOfOwnershipCard3D.kpiPills.verified')}
            </span>
            <span className={styles.kpiPill}>
              <strong>{proofKpi.pending}</strong> {t('HoldingsProofOfOwnershipCard3D.kpiPills.pending')}
            </span>
          </div>
        </header>

        <div className={styles.mainGrid}>
          <section className={`${styles.submitPanel} card`} aria-hidden>
            <h4 className={styles.panelTitle}>{t('HoldingsProofOfOwnershipCard3D.submitPanel.title')}</h4>

            <label className={styles.field}>
              <span className={styles.label}>{t('HoldingsProofOfOwnershipCard3D.submitPanel.tickerLabel')}</span>
              <div className={styles.inputMock}>{formDefaults.ticker}</div>
            </label>

            <div className={styles.uploadArea}>
              <div className={styles.uploadPreview} />
              <div className={styles.uploadText}>{t('HoldingsProofOfOwnershipCard3D.submitPanel.uploadText')}</div>
            </div>

            <div className={styles.checkList}>
              {checklist.map((item) => (
                <div key={item} className={styles.checkItem}>{item}</div>
              ))}
            </div>

            <button type='button' className={`btn btnGradient ${styles.submitButton}`} aria-hidden>
              <span className={`btnGradientInner ${styles.submitButtonInner}`}>{t('HoldingsProofOfOwnershipCard3D.submitPanel.submitButton')}</span>
            </button>
          </section>

          <aside className={`${styles.timelinePanel} card`} aria-hidden>
            <h4 className={styles.panelTitle}>{t('HoldingsProofOfOwnershipCard3D.timelinePanel.title')}</h4>
            <div className={styles.timelineList}>
              {recentProofs.map((item) => (
                <div key={`${item.ticker}-${item.submittedAt}`} className={styles.proofRow}>
                  <div className={styles.proofDot} />
                  <div className={styles.proofMain}>
                    <div className={styles.proofTop}>
                      <span className={styles.ticker}>{t('HoldingsProofOfOwnershipCard3D.timelinePanel.tickerPrefix')}{item.ticker}</span>
                      <span className={`${styles.statusChip} ${statusClass(item.status)}`}>{item.status}</span>
                    </div>
                    <span className={styles.submitted}>{item.submittedAt}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.helpCard}>
              <div className={styles.helpTitle}>{t('HoldingsProofOfOwnershipCard3D.timelinePanel.helpCard.title')}</div>
              <div className={styles.helpText}>{t('HoldingsProofOfOwnershipCard3D.timelinePanel.helpCard.text')}</div>
            </div>
          </aside>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
