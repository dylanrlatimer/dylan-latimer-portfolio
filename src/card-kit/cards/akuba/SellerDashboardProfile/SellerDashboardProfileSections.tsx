'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getMockContacts, getMockProfile, getMockSidebar } from './mockData';
import styles from './SellerDashboardProfileCard3D.module.css';

function UserIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='8' cy='5.5' r='2.2' stroke='currentColor' strokeWidth='1.2' />
      <path d='M3.5 13.5c.8-2.2 2.6-3.5 4.5-3.5s3.7 1.3 4.5 3.5' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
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

function FileIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M4.5 2.5h4.3L12.5 6.2v7.3H4.5V2.5Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <path d='M8 2.5v3.7h4.5' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
    </svg>
  );
}

const NAV_ICONS = {
  profile: UserIcon,
  products: PackageIcon,
  application: FileIcon,
} as const;

function PencilIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M10.2 2.8 13.2 5.8 5.4 13.6H2.4V10.6L10.2 2.8Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M3.5 4.5h9M6 4.5V3.5h4v1M5.5 4.5v8.5h5V4.5' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function ShareIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='12.5' cy='3.5' r='1.6' stroke='currentColor' strokeWidth='1.2' />
      <circle cx='3.5' cy='8' r='1.6' stroke='currentColor' strokeWidth='1.2' />
      <circle cx='12.5' cy='12.5' r='1.6' stroke='currentColor' strokeWidth='1.2' />
      <path d='M5 7.2 10.2 4.5M5 8.8l5.2 2.7' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M6.5 3.5H4.8A1.3 1.3 0 0 0 3.5 4.8v6.7a1.3 1.3 0 0 0 1.3 1.3h6.7a1.3 1.3 0 0 0 1.3-1.3V9.5' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
      <path d='M8.5 3.5h4v4M7 9 12.5 3.5' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' strokeLinejoin='round' />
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

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M8 4v8M4 8h8' stroke='currentColor' strokeWidth='1.4' strokeLinecap='round' />
    </svg>
  );
}

function ContactIcon({ contactId }: { contactId: string }) {
  const className = styles.contactMethodIcon;

  if (contactId === 'email') {
    return (
      <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
        <path d='M2.5 4.5h11v7H2.5v-7Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
        <path d='m2.5 5.2 5.5 3.4 5.5-3.4' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      </svg>
    );
  }

  if (contactId === 'phone') {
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

  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <rect x='3' y='3' width='10' height='10' rx='2.5' stroke='currentColor' strokeWidth='1.2' />
      <circle cx='8' cy='8' r='2.2' stroke='currentColor' strokeWidth='1.2' />
      <circle cx='11.3' cy='4.7' r='0.55' fill='currentColor' />
    </svg>
  );
}

function MockField({
  label,
  value,
  optional,
  multiline = false,
  optionalLabel,
}: {
  label: string;
  value: string;
  optional?: boolean;
  multiline?: boolean;
  optionalLabel?: string;
}) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>
        {label}
        {optional ? <span className={styles.optional}>{optionalLabel}</span> : null}
      </span>
      <div className={`${styles.input} ${multiline ? styles.textarea : ''}`}>{value}</div>
    </label>
  );
}

export function DashboardSidebarMock() {
  const t = useCardKitCard('akuba', 'seller-dashboard-profile');
  const sidebar = getMockSidebar(t);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <p className={styles.sidebarEyebrow}>{sidebar.dashboardLabel}</p>
        <h2 className={styles.sidebarBusiness}>{sidebar.businessName}</h2>
        <div className={styles.sidebarStatus}>
          <span className={styles.statusDot} />
          <span>{sidebar.statusLabel}</span>
        </div>
      </div>

      <nav className={styles.sidebarNav}>
        <ul className={styles.navList}>
          {sidebar.navItems.map((item) => {
            const Icon = NAV_ICONS[item.id];

            return (
              <li key={item.id}>
                <span className={item.active ? styles.navItemActive : styles.navItem}>
                  <Icon className={styles.navIcon} />
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

export function SellerDashboardProfileMock() {
  const t = useCardKitCard('akuba', 'seller-dashboard-profile');
  const profile = getMockProfile(t);
  const contacts = getMockContacts(t);

  return (
    <div className={styles.page} aria-hidden>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>{profile.title}</h2>
          <p className={styles.pageDescription}>{profile.description}</p>
        </div>
        <div className={styles.headerActions}>
          <span className={styles.headerButton}>
            {t('SellerDashboardProfileSections.SellerDashboardProfileMock.share')}
            <ShareIcon className={styles.headerButtonIcon} />
          </span>
          <span className={styles.headerButton}>
            {t('SellerDashboardProfileSections.SellerDashboardProfileMock.viewLivePage')}
            <ExternalLinkIcon className={styles.headerButtonIcon} />
          </span>
        </div>
      </div>

      <div className={styles.pendingBanner}>
        <div className={styles.pendingTop}>
          <div className={styles.pendingIconWrap}>
            <ClockIcon className={styles.pendingIcon} />
          </div>
          <div>
            <p className={styles.pendingTitle}>{profile.pendingTitle}</p>
            <p className={styles.pendingBody}>{profile.pendingBody}</p>
          </div>
        </div>
        <div className={styles.pendingFooter}>
          <span className={styles.pendingLink}>{profile.viewApplicationStatus}</span>
        </div>
      </div>

      <section className={styles.profileCard}>
        <div className={styles.bannerWrap}>
          <div className={styles.banner} style={{ background: profile.bannerGradient }} />
          <div className={styles.logoWrap}>
            <div className={styles.logo} style={{ background: profile.logoGradient }} />
          </div>
        </div>

        <div className={styles.mediaBar}>
          <div>
            <p className={styles.mediaTitle}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.sellerBannerTitle')}</p>
            <p className={styles.mediaHint}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.bannerHint')}</p>
            <span className={styles.mediaLink}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.changeLogo')}</span>
          </div>
          <div className={styles.mediaActions}>
            <span className={styles.mediaRemove}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.removeBanner')}</span>
            <span className={styles.mediaChange}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.changeBanner')}</span>
          </div>
        </div>

        <div className={styles.profileFields}>
          <MockField label={t('SellerDashboardProfileSections.SellerDashboardProfileMock.businessNameLabel')} value={profile.businessName} />
          <MockField
            label={t('SellerDashboardProfileSections.SellerDashboardProfileMock.descriptionLabel')}
            value={profile.descriptionText}
            optional
            optionalLabel={t('SellerDashboardProfileSections.SellerDashboardProfileMock.optional')}
            multiline
          />
          <MockField label={t('SellerDashboardProfileSections.SellerDashboardProfileMock.marketLabel')} value={profile.market} />
        </div>

        <div className={styles.profileFooter}>
          <span className={styles.saveButton}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.saveChanges')}</span>
        </div>
      </section>

      <section className={styles.contactsCard}>
        <div className={styles.contactsHeader}>
          <div>
            <h3 className={styles.contactsTitle}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.contactsTitle')}</h3>
            <p className={styles.contactsDescription}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.contactsDescription')}</p>
          </div>
          <span className={styles.addMethodButton}>
            <PlusIcon className={styles.addMethodIcon} />
            {t('SellerDashboardProfileSections.SellerDashboardProfileMock.addMethod')}
          </span>
        </div>

        <div className={styles.contactsList}>
          {contacts.map((contact) => (
            <div key={contact.id} className={styles.contactRow}>
              <div className={styles.contactMain}>
                <div className={styles.contactIconWrap}>
                  <ContactIcon contactId={contact.id} />
                </div>
                <div className={styles.contactBody}>
                  <p className={styles.contactType}>{contact.type}</p>
                  <p className={styles.contactValue}>{contact.value}</p>
                </div>
              </div>
              <div className={styles.contactActions}>
                {contact.isPrimary ? (
                  <span className={styles.primaryBadge}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.primaryBadge')}</span>
                ) : (
                  <span className={styles.setPrimary}>{t('SellerDashboardProfileSections.SellerDashboardProfileMock.setPrimary')}</span>
                )}
                <span className={styles.iconButton} aria-hidden>
                  <PencilIcon className={styles.rowActionIcon} />
                </span>
                <span className={styles.iconButtonDanger} aria-hidden>
                  <TrashIcon className={styles.rowActionIcon} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
