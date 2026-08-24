'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getFilterTabs, getMockReports, getModerationCopy, getSelectedDetail } from './mockData';
import styles from './ModerationInboxCard3D.module.css';

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='7' cy='7' r='4.2' stroke='currentColor' strokeWidth='1.2' />
      <path d='m10.2 10.2 3.3 3.3' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='8' cy='5.5' r='2.2' stroke='currentColor' strokeWidth='1.1' />
      <path d='M3.5 13.5c.8-2.2 2.4-3.3 4.5-3.3s3.7 1.1 4.5 3.3' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' />
    </svg>
  );
}

function PackageIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M2.8 5.2 8 2.5l5.2 2.7v5.6L8 15.5l-5.2-2.7V5.2Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <path d='M8 8.2v7.3M2.8 5.2 8 8.2l5.2-3' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
    </svg>
  );
}

function StoreIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M2.8 6.2 3.8 3.5h8.4l1 2.7v6.3H2.8V6.2Z' stroke='currentColor' strokeWidth='1.1' strokeLinejoin='round' />
      <path d='M5.5 12.5V8.2h5v4.3' stroke='currentColor' strokeWidth='1.1' strokeLinejoin='round' />
    </svg>
  );
}

function MessageIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M3 4.5h10v6.5H6.2L3 13.5V4.5Z' stroke='currentColor' strokeWidth='1.1' strokeLinejoin='round' />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <rect x='3' y='4' width='10' height='9' rx='1.2' stroke='currentColor' strokeWidth='1.1' />
      <path d='M5.2 2.8v2.2M10.8 2.8v2.2M3 6.8h10' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' />
    </svg>
  );
}

function FlagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M4.5 2.8v10.4M4.5 3.8h6.2l-1.2 2.2 1.2 2.2H4.5' stroke='currentColor' strokeWidth='1.1' strokeLinejoin='round' />
    </svg>
  );
}

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M6.5 3.5h6v6M9.2 6.8 12.5 3.5M12.5 3.5H9.8M12.5 3.5v2.7' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M3.5 6.5v6h6' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function XCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='8' cy='8' r='5.2' stroke='currentColor' strokeWidth='1.1' />
      <path d='m5.8 5.8 4.4 4.4M10.2 5.8l-4.4 4.4' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' />
    </svg>
  );
}

function TargetIcon({ targetType }: { targetType: 'product' | 'seller' | 'review' }) {
  if (targetType === 'seller') return <StoreIcon className={styles.listThumbSvg} />;
  if (targetType === 'review') return <MessageIcon className={styles.listThumbSvg} />;
  return <PackageIcon className={styles.listThumbSvg} />;
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.detailField}>
      <span className={styles.detailFieldLabel}>{label}</span>
      <span className={styles.detailFieldValue}>{value}</span>
    </div>
  );
}

export function ModerationListPanelMock() {
  const t = useCardKitCard('akuba', 'moderation-inbox');
  const copy = getModerationCopy(t);
  const filterTabs = getFilterTabs(t);
  const reports = getMockReports(t);

  return (
    <aside className={styles.listPanel}>
      <div className={styles.listHeader}>
        <div className={styles.listHeaderTop}>
          <div>
            <h2 className={styles.listTitle}>{copy.title}</h2>
            <p className={styles.listCount}>{copy.listingCount}</p>
          </div>
        </div>

        <div className={styles.filterTabs}>
          {filterTabs.map((tab) => (
            <span key={tab.id} className={tab.active ? styles.filterTabActive : styles.filterTab}>
              {tab.label}
            </span>
          ))}
        </div>

        <div className={styles.searchWrap}>
          <SearchIcon className={styles.searchIcon} />
          <span className={styles.searchInput}>{copy.searchPlaceholder}</span>
        </div>
      </div>

      <ul className={styles.itemList}>
        {reports.map((report) => (
          <li key={report.id}>
            <div className={`${styles.listItem} ${report.selected ? styles.listItemSelected : ''}`}>
              {report.thumbnailGradient ? (
                <div className={styles.listThumb} style={{ background: report.thumbnailGradient }} />
              ) : (
                <div className={`${styles.listThumbIcon} ${report.selected ? styles.listThumbIconSelected : ''}`}>
                  <TargetIcon targetType={report.targetType} />
                </div>
              )}
              <div className={styles.listBody}>
                <p className={`${styles.listItemTitle} ${report.selected ? styles.listItemTitleSelected : ''}`}>{report.title}</p>
                <p className={styles.listItemReason}>{report.reason}</p>
                <div className={styles.listItemMeta}>
                  <UserIcon className={styles.metaIcon} />
                  <span>{report.reporter}</span>
                  <span className={styles.metaSep}>·</span>
                  <span>{report.date}</span>
                  <span className={styles.metaSep}>·</span>
                  <span>{report.targetState}</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function ModerationDetailPanelMock() {
  const t = useCardKitCard('akuba', 'moderation-inbox');
  const copy = getModerationCopy(t);
  const detail = getSelectedDetail(t);

  return (
    <div className={styles.detailPanel}>
      <div className={styles.detailScroll}>
        <div className={styles.detailContent}>
          <div className={styles.hero}>
            <div className={styles.heroThumb} style={{ background: detail.thumbnailGradient }} />
            <div className={styles.heroBody}>
              <div className={styles.heroTop}>
                <div className={styles.heroText}>
                  <h2 className={styles.heroTitle}>{detail.title}</h2>
                  <p className={styles.heroReason}>{detail.reason}</p>
                </div>
                <span className={styles.statusBadge}>{detail.status}</span>
              </div>
              <div className={styles.heroMeta}>
                <span className={styles.metaChip}>
                  <UserIcon className={styles.metaChipIcon} />
                  {detail.reporter}
                </span>
                <span className={styles.metaChip}>
                  <CalendarIcon className={styles.metaChipIcon} />
                  {detail.date}
                </span>
                <span className={styles.metaChip}>
                  <FlagIcon className={styles.metaChipIcon} />
                  {detail.targetState}
                </span>
              </div>
            </div>
          </div>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>{copy.sections.report}</h3>
            <div className={styles.sectionStack}>
              <DetailField label={copy.sections.reason} value={detail.reason} />
              <DetailField label={copy.sections.comment} value={detail.comment} />
            </div>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>{copy.sections.target}</h3>
            <div className={styles.targetGrid}>
              <DetailField label={copy.sections.seller} value={detail.target.seller} />
              <DetailField label={copy.sections.category} value={detail.target.category} />
              <DetailField label={copy.sections.price} value={detail.target.price} />
              <DetailField label={copy.sections.currentState} value={detail.target.currentState} />
            </div>
            <span className={styles.viewLink}>
              {copy.viewListing}
              <ExternalLinkIcon className={styles.viewLinkIcon} />
            </span>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>{copy.decision}</h3>
            <div className={styles.actionsRow}>
              <div className={styles.actionsLeft}>
                <span className={styles.secondaryButton}>{copy.dismiss}</span>
                <span className={styles.secondaryButton}>{copy.resolve}</span>
              </div>
              <span className={styles.destructiveButton}>
                <XCircleIcon className={styles.destructiveIcon} />
                {copy.hideProduct}
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
