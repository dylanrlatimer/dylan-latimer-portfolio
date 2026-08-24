'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { getProposalSubmissionMetrics, getProposalSubmissionTimeline, PROPOSAL_COMMS_GHOST_WIDTHS, PROPOSAL_SUBMITTED_GHOST_WIDTHS } from './mockData';
import styles from './ProposalSignaturesSubmissionCard3D.module.css';

export function SubmissionStatusMock() {
  const t = useCardKitCard('equivox', 'proposal-signatures');

  return (
    <div className={`card-alt ${styles.statusCard}`} aria-hidden>
      <h2 className={styles.statusTitle}>{t('ProposalSignaturesSections.SubmissionStatusMock.title')}</h2>

      <div className={styles.meta}>
        <span className={styles.label}>{t('ProposalSignaturesSections.SubmissionStatusMock.submittedLabel')}</span>
        <span className={styles.value}>{t('ProposalSignaturesSections.SubmissionStatusMock.submittedValue')}</span>
      </div>

      <div className={styles.statusPill}>
        <span className={styles.statusIcon}>{t('ProposalSignaturesSections.SubmissionStatusMock.statusIcon')}</span>
        <span className={styles.statusText}>{t('ProposalSignaturesSections.SubmissionStatusMock.statusText')}</span>
      </div>
    </div>
  );
}

export function SubmittedDraftMock() {
  const t = useCardKitCard('equivox', 'proposal-signatures');

  return (
    <div className={`card-alt ${styles.draftCard}`} aria-hidden>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {t('ProposalSignaturesSections.SubmittedDraftMock.titlePrefix')}{' '}
          <span className={styles.ticker}>{t('ProposalSignaturesSections.SubmittedDraftMock.ticker')}</span>
        </h2>
      </div>

      <div className={styles.divider} />
      <GhostLines widths={[...PROPOSAL_SUBMITTED_GHOST_WIDTHS]} className={styles.ghostStack} lineClassName={styles.ghostLine} />
    </div>
  );
}

export function FollowUpDashboardMock() {
  const t = useCardKitCard('equivox', 'proposal-signatures');
  const metrics = getProposalSubmissionMetrics(t);
  const timeline = getProposalSubmissionTimeline(t);

  return (
    <div className={`card-alt ${styles.dashboardCard}`} aria-hidden>
      <div className={styles.dashboardHeader}>
        <h3 className={styles.dashboardTitle}>{t('ProposalSignaturesSections.FollowUpDashboardMock.title')}</h3>
        <span className={styles.dashboardBadge}>{t('ProposalSignaturesSections.FollowUpDashboardMock.badge')}</span>
      </div>

      <div className={styles.metricsGrid}>
        {metrics.map((metric) => (
          <div key={metric.label} className={styles.metricTile}>
            <span className={styles.metricLabel}>{metric.label}</span>
            <span className={styles.metricValue}>{metric.value}</span>
          </div>
        ))}
      </div>

      <div className={styles.timeline}>
        {timeline.map((event) => (
          <div key={event.title} className={styles.timelineRow}>
            <span className={styles.timelineDot} />
            <div className={styles.timelineContent}>
              <span className={styles.timelineTitle}>{event.title}</span>
              <span className={styles.timelineTime}>{event.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.commsPanel}>
        <span className={styles.commsTitle}>{t('ProposalSignaturesSections.FollowUpDashboardMock.emailChainTitle')}</span>
        <GhostLines widths={[...PROPOSAL_COMMS_GHOST_WIDTHS]} className={styles.ghostStack} lineClassName={styles.ghostLine} />
      </div>
    </div>
  );
}
