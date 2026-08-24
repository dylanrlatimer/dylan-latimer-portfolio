'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getReportCopy } from './mockData';
import styles from './ModerationReportCard3D.module.css';

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='m4.5 4.5 7 7M11.5 4.5l-7 7' stroke='currentColor' strokeWidth='1.3' strokeLinecap='round' />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M4 6l4 4 4-4' stroke='currentColor' strokeWidth='1.3' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

export function ReportModalMock() {
  const t = useCardKitCard('akuba', 'moderation-report');
  const reportCopy = getReportCopy(t);

  return (
    <div className={styles.modal} aria-hidden>
      <span className={styles.closeButton}>
        <CloseIcon className={styles.closeIcon} />
      </span>

      <div className={styles.header}>
        <p className={styles.heading}>{reportCopy.heading}</p>
        <p className={styles.description}>{reportCopy.description}</p>
      </div>

      <div className={styles.form}>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>{reportCopy.reason}</span>
          <div className={styles.select}>
            <span className={styles.selectValue}>{reportCopy.selectedReason}</span>
            <ChevronIcon className={styles.selectChevron} />
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.fieldLabel}>{reportCopy.detailsOptional}</span>
          <div className={styles.textarea}>
            <span className={styles.textareaValue}>{reportCopy.details}</span>
          </div>
        </div>

        <span className={styles.submitButton}>{reportCopy.submitReport}</span>
      </div>
    </div>
  );
}
