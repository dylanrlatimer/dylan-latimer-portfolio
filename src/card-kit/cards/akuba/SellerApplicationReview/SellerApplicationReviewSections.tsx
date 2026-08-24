'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getSteps as getFormSteps } from '../SellerApplicationForm/mockData';
import { getFilterTabs, getMockApplications, getMockDetail } from './mockData';
import styles from './SellerApplicationReviewCard3D.module.css';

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

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M2.5 4.5h11v7H2.5v-7Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <path d='m2.5 5.2 5.5 3.4 5.5-3.4' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M4.8 2.8h1.8c.4 0 .8.3.9.7l.5 2.1c.1.4 0 .8-.3 1.1l-1 .9c.8 1.6 2.1 2.9 3.7 3.7l.9-1c.3-.3.7-.4 1.1-.3l2.1.5c.4.1.7.5.7.9v1.8c0 .5-.4.9-.9.9-4.5 0-8.1-3.6-8.1-8.1 0-.5.4-.9.9-.9Z'
        stroke='currentColor'
        strokeWidth='1.1'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='8' cy='8' r='5.5' stroke='currentColor' strokeWidth='1.2' />
      <path d='M2.5 8h11M8 2.5c1.6 1.5 2.5 3.5 2.5 5.5S9.6 11.5 8 13M8 2.5C6.4 4 5.5 6 5.5 8s.9 4 2.5 5.5' stroke='currentColor' strokeWidth='1.1' />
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

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='7' cy='7' r='4.2' stroke='currentColor' strokeWidth='1.2' />
      <path d='m10.2 10.2 2.3 2.3' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

export function ApplicationListSidebar() {
  const t = useCardKitCard('akuba', 'seller-application-review');
  const filterTabs = getFilterTabs(t);
  const mockApplications = getMockApplications(t);
  const activeTab = filterTabs[0];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarTitle}>{t('SellerApplicationReviewSections.ApplicationListSidebar.sidebarTitle')}</h2>
        <p className={styles.sidebarCount}>{t('SellerApplicationReviewSections.ApplicationListSidebar.sidebarCount')}</p>

        <div className={styles.filterTabs}>
          {filterTabs.map((tab) => (
            <span key={tab} className={tab === activeTab ? styles.filterTabActive : styles.filterTab}>
              {tab}
            </span>
          ))}
        </div>

        <div className={styles.searchWrap}>
          <SearchIcon className={styles.searchIcon} />
          <span className={styles.searchInput}>{t('SellerApplicationReviewSections.ApplicationListSidebar.searchPlaceholder')}</span>
        </div>
      </div>

      <ul className={styles.applicationList}>
        {mockApplications.map((app) => (
          <li key={app.id}>
            <div className={app.selected ? styles.listItemActive : styles.listItem}>
              <div className={styles.listLogo} style={{ background: app.logoGradient }} />
              <div className={styles.listBody}>
                <div className={styles.listTopRow}>
                  <span className={app.selected ? styles.listBusinessActive : styles.listBusiness}>{app.businessName}</span>
                </div>
                <p className={styles.listName}>{app.fullName}</p>
                <div className={styles.listMeta}>
                  <MapPinIcon className={styles.listMetaIcon} />
                  <span>
                    {app.city}, {app.province}
                  </span>
                  <span className={styles.listMetaDot}>·</span>
                  <span>{app.date}</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </aside>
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

function ContactRow({ icon: Icon, label, value }: { icon: typeof MailIcon; label: string; value: string }) {
  return (
    <div className={styles.contactRow}>
      <div className={styles.contactIconWrap}>
        <Icon className={styles.contactIcon} />
      </div>
      <div className={styles.contactBody}>
        <span className={styles.contactLabel}>{label}</span>
        <p className={styles.contactValue}>{value}</p>
      </div>
    </div>
  );
}

export function ApplicationDetailMock() {
  const t = useCardKitCard('akuba', 'seller-application-review');
  const formT = useCardKitCard('akuba', 'seller-application-form');
  const formStepTwoFields = getFormSteps(formT)[1].fields;
  const app = getMockDetail(t);
  const contactLabels = {
    email: t('SellerApplicationReviewSections.ApplicationDetailMock.contactLabels.email'),
    phone: t('SellerApplicationReviewSections.ApplicationDetailMock.contactLabels.phone'),
    website: t('SellerApplicationReviewSections.ApplicationDetailMock.contactLabels.website'),
  };

  return (
    <div className={styles.detailPage} aria-hidden>
      <div className={styles.detailHero}>
        <div className={styles.detailLogo} style={{ background: app.logoGradient }} />
        <div className={styles.detailHeroBody}>
          <div className={styles.detailHeroTop}>
            <div>
              <h1 className={styles.detailTitle}>{app.businessName}</h1>
              <p className={styles.detailSubtitle}>{app.fullName}</p>
            </div>
            <span className={styles.statusBadge}>{app.status}</span>
          </div>
          <div className={styles.metaChips}>
            <span className={styles.metaChip}>
              <MapPinIcon className={styles.metaChipIcon} />
              {app.city}, {app.province}
            </span>
            <span className={styles.metaChip}>
              <CalendarIcon className={styles.metaChipIcon} />
              {app.appliedDate}
            </span>
          </div>
        </div>
      </div>

      <section className={styles.detailSection}>
        <h3 className={styles.sectionHeading}>{t('SellerApplicationReviewSections.ApplicationDetailMock.contactSectionTitle')}</h3>
        <div className={styles.contactStack}>
          <ContactRow icon={MailIcon} label={contactLabels.email} value={app.email} />
          <ContactRow icon={PhoneIcon} label={contactLabels.phone} value={app.phone} />
          <ContactRow icon={GlobeIcon} label={contactLabels.website} value={app.website} />
        </div>
      </section>

      <section className={styles.detailSection}>
        <h3 className={styles.sectionHeading}>{t('SellerApplicationReviewSections.ApplicationDetailMock.marketSectionTitle')}</h3>
        <p className={styles.sectionHint}>{t('SellerApplicationReviewSections.ApplicationDetailMock.marketSectionHint')}</p>
        <div className={styles.marketField}>
          <span className={styles.detailLabel}>{t('SellerApplicationReviewSections.ApplicationDetailMock.marketLabel')}</span>
          <div className={styles.marketSelect}>{app.market}</div>
          <p className={styles.marketCurrent}>
            {t('SellerApplicationReviewSections.ApplicationDetailMock.marketCurrentPrefix')} {app.market}
          </p>
        </div>
      </section>

      <section className={styles.detailSection}>
        <h3 className={styles.sectionHeading}>{t('SellerApplicationReviewSections.ApplicationDetailMock.businessSectionTitle')}</h3>
        <div className={styles.detailGrid}>
          <DetailField label={formStepTwoFields[2].label} value={app.businessType} />
          <DetailField label={formStepTwoFields[3].label} value={app.operatingDuration} />
          <div className={styles.detailFieldFull}>
            <DetailField label={formStepTwoFields[0].label} value={app.productsOrServices} />
          </div>
        </div>
      </section>

      <section className={styles.detailSection}>
        <h3 className={styles.sectionHeading}>{t('SellerApplicationReviewSections.ApplicationDetailMock.applicationSectionTitle')}</h3>
        <DetailField label={t('SellerApplicationReviewSections.ApplicationDetailMock.describeProductsLabel')} value={app.productDescription} />
        <div className={styles.sourceWrap}>
          <span className={styles.detailLabel}>{t('SellerApplicationReviewSections.ApplicationDetailMock.productSourcesLabel')}</span>
          <div className={styles.sourcePills}>
            {app.productSources.map((source) => (
              <span key={source} className={styles.sourcePill}>
                {source}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.detailSection}>
        <h3 className={styles.sectionHeading}>{t('SellerApplicationReviewSections.ApplicationDetailMock.complianceSectionTitle')}</h3>
        <div className={styles.detailGrid}>
          <DetailField label={t('SellerApplicationReviewSections.ApplicationDetailMock.foodSafetyLabel')} value={app.foodSafety} />
          <DetailField label={t('SellerApplicationReviewSections.ApplicationDetailMock.photosAuthenticLabel')} value={app.photosAuthentic} />
        </div>
      </section>

      <section className={styles.detailSection}>
        <h3 className={styles.sectionHeading}>{t('SellerApplicationReviewSections.ApplicationDetailMock.sampleImagesTitle')}</h3>
        <div className={styles.sampleGrid}>
          {app.sampleGradients.map((gradient) => (
            <div key={gradient} className={styles.sampleTile} style={{ background: gradient }} />
          ))}
        </div>
      </section>

      <section className={styles.detailSection}>
        <h3 className={styles.sectionHeading}>{t('SellerApplicationReviewSections.ApplicationDetailMock.reviewDecisionTitle')}</h3>
        <div className={styles.reviewField}>
          <span className={styles.detailLabel}>{t('SellerApplicationReviewSections.ApplicationDetailMock.noteLabel')}</span>
          <div className={styles.reviewTextarea}>{t('SellerApplicationReviewSections.ApplicationDetailMock.notePlaceholder')}</div>
        </div>
        <div className={styles.reviewActions}>
          <span className={styles.reviewSuspend}>{t('SellerApplicationReviewSections.ApplicationDetailMock.suspend')}</span>
          <div className={styles.reviewPrimaryActions}>
            <span className={styles.reviewReject}>{t('SellerApplicationReviewSections.ApplicationDetailMock.reject')}</span>
            <span className={styles.reviewApprove}>{t('SellerApplicationReviewSections.ApplicationDetailMock.approve')}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
