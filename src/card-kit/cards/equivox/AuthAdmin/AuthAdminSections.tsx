'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import styles from './AuthAdminCard3D.module.css';
import { getAuthAdminMediaItems, getAuthAdminStats, type AuthAdminMediaItem } from './mockData';

function statusClass(status: AuthAdminMediaItem['status']) {
  if (status === 'pending') return styles.statusPending;
  if (status === 'review') return styles.statusReview;
  if (status === 'failed') return styles.statusFailed;
  return styles.statusBlocked;
}

export function AuthAdminSidebarMock() {
  const t = useCardKitCard('equivox', 'auth-admin');
  const nav = t.raw('AuthAdminSections.AuthAdminSidebarMock.nav') as Array<{ label: string; badge?: string }>;

  return (
    <aside className={styles.sidebar}>
      <div className={`${styles.sidebarCard} card`} aria-hidden>
        <h3 className={styles.sidebarTitle}>{t('AuthAdminSections.AuthAdminSidebarMock.title')}</h3>
        <ul className={styles.navList}>
          {nav.map((item, index) => (
            <li key={item.label}>
              <button type='button' className={index === 0 ? styles.navItemActive : styles.navItem}>
                {item.label}
                {item.badge ? <span className={styles.navBadge}>{item.badge}</span> : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export function AuthAdminContentMock() {
  const t = useCardKitCard('equivox', 'auth-admin');
  const stats = getAuthAdminStats(t);
  const mediaItems = getAuthAdminMediaItems(t);
  const actions = t.raw('AuthAdminSections.AuthAdminContentMock.actions') as string[];

  return (
    <section className={styles.content}>
      <div className={`${styles.contentCard} card`} aria-hidden>
        <header className={styles.header}>
          <h3 className={styles.title}>{t('AuthAdminSections.AuthAdminContentMock.title')}</h3>
          <p className={styles.subtitle}>{t('AuthAdminSections.AuthAdminContentMock.subtitle')}</p>
        </header>

        <div className={styles.statsRow}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.statCard}>
              <span className={styles.statLabel}>{stat.label}</span>
              <span className={styles.statValue}>{stat.value}</span>
            </div>
          ))}
        </div>

        <div className={styles.mediaList}>
          {mediaItems.map((item, index) => (
            <article key={item.id} className={styles.mediaRow}>
              <div className={styles.mediaThumb} data-variant={(index % 3) + 1} />

              <div className={styles.mediaMain}>
                <div className={styles.mediaTop}>
                  <span className={styles.mediaId}>{item.id}...</span>
                </div>
                <div className={styles.mediaMeta}>
                  {item.type.toUpperCase()} • {t('AuthAdminSections.AuthAdminContentMock.mediaMetaPrefix')}{item.user}
                </div>
              </div>

              <div className={styles.mediaActions}>
                <span className={`${styles.statusChip} ${statusClass(item.status)}`}>{item.status}</span>
                {actions.map((action) => (
                  <button key={action} type='button' className={`btn btnHollow ${styles.actionButton}`}>
                    {action}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className={styles.toolingSection}>
          <div className={`${styles.toolCard} card-alt`}>
            <div className={styles.toolTitleRow}>
              <h4 className={styles.toolTitle}>{t('AuthAdminSections.AuthAdminContentMock.finnhubRelay.title')}</h4>
              <span className={styles.healthUp}>{t('AuthAdminSections.AuthAdminContentMock.finnhubRelay.status')}</span>
            </div>
            <p className={styles.toolMeta}>{t('AuthAdminSections.AuthAdminContentMock.finnhubRelay.meta')}</p>
            <button type='button' className={`btn btnNeutral ${styles.toolButton}`}>
              {t('AuthAdminSections.AuthAdminContentMock.finnhubRelay.button')}
            </button>
          </div>

          <div className={`${styles.toolCard} card-alt`}>
            <div className={styles.toolTitleRow}>
              <h4 className={styles.toolTitle}>{t('AuthAdminSections.AuthAdminContentMock.edgeFunctions.title')}</h4>
              <span className={styles.healthNeutral}>{t('AuthAdminSections.AuthAdminContentMock.edgeFunctions.status')}</span>
            </div>
            <p className={styles.toolMeta}>
              {t('AuthAdminSections.AuthAdminContentMock.edgeFunctions.functionName')} • {t('AuthAdminSections.AuthAdminContentMock.edgeFunctions.functionMode')}
            </p>
            <button type='button' className={`btn btnNeutral ${styles.toolButton}`}>
              {t('AuthAdminSections.AuthAdminContentMock.edgeFunctions.button')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
