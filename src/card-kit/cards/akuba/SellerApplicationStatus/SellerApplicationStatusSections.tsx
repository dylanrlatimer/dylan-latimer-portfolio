'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getMockApplication } from './mockData';
import styles from './SellerApplicationStatusCard3D.module.css';

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M8 1.8c-2 0-3.6 1.5-3.6 3.4 0 2.6 3.6 6.8 3.6 6.8s3.6-4.2 3.6-6.8C11.6 3.3 10 1.8 8 1.8Z'
        stroke='currentColor'
        strokeWidth='1.2'
      />
      <circle cx='8' cy='5.1' r='1.1' fill='currentColor' />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M3 3.5h10v9.5H3V3.5Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <path d='M5 2.5v2M11 2.5v2M3 6.5h10' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='8' cy='8' r='5.5' stroke='currentColor' strokeWidth='1.2' />
      <path d='M8 5.2V8l2.2 1.4' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.detailField}>
      <span className={styles.detailLabel}>{label}</span>
      <p className={styles.detailValue}>{value}</p>
    </div>
  );
}

export function SellerApplicationStatusMock() {
  const t = useCardKitCard('akuba', 'seller-application-status');
  const app = getMockApplication(t);

  return (
    <div className={styles.page} aria-hidden>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>{app.title}</h2>
          <p className={styles.pageDescription}>{app.description}</p>
        </div>
        <span className={styles.statusBadge}>{app.statusLabel}</span>
      </div>

      <div className={styles.pendingBanner}>
        <div className={styles.pendingIconWrap}>
          <ClockIcon className={styles.pendingIcon} />
        </div>
        <div>
          <p className={styles.pendingTitle}>{app.pendingTitle}</p>
          <p className={styles.pendingBody}>{app.pendingBody}</p>
        </div>
      </div>

      <section className={styles.applicationCard}>
        <div className={styles.applicationHero}>
          <div className={styles.applicationLogo} style={{ background: app.logoGradient }} />
          <div className={styles.applicationHeroBody}>
            <h3 className={styles.applicationTitle}>{app.businessName}</h3>
            <p className={styles.applicationSubtitle}>{app.fullName}</p>
            <div className={styles.applicationMeta}>
              <span className={styles.metaChip}>
                <MapPinIcon className={styles.metaIcon} />
                {app.city}, {app.province}
              </span>
              <span className={styles.metaChip}>
                <CalendarIcon className={styles.metaIcon} />
                {t('SellerApplicationStatusSections.SellerApplicationStatusMock.submittedPrefix')} {app.submittedDate}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.detailGrid}>
          <DetailField label={t('SellerApplicationStatusSections.SellerApplicationStatusMock.businessTypeLabel')} value={app.businessType} />
          <DetailField label={t('SellerApplicationStatusSections.SellerApplicationStatusMock.operatingDurationLabel')} value={app.operatingDuration} />
          <div className={styles.detailFieldFull}>
            <DetailField label={t('SellerApplicationStatusSections.SellerApplicationStatusMock.productsLabel')} value={app.productsOrServices} />
          </div>
        </div>

        <div className={styles.detailBlock}>
          <DetailField label={t('SellerApplicationStatusSections.SellerApplicationStatusMock.describeProductsLabel')} value={app.productDescription} />
          <div className={styles.sourceWrap}>
            <span className={styles.detailLabel}>{t('SellerApplicationStatusSections.SellerApplicationStatusMock.productSourcesLabel')}</span>
            <div className={styles.sourcePills}>
              {app.productSources.map((source) => (
                <span key={source} className={styles.sourcePill}>
                  {source}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
