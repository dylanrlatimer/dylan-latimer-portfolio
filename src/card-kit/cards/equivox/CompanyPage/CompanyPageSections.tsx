'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import {
  getCompanyPageInfo,
  getCompanyPageKpis,
  getCompanyPageNews,
  getCompanyPageOwnership,
  getCompanyPageTabs,
  getCompanyPageTimeframes,
} from './mockData';
import styles from './CompanyPageCard3D.module.css';

function SearchIconMini() {
  return (
    <svg width='50' height='50' viewBox='0 0 24 24' fill='none' aria-hidden>
      <circle cx='11' cy='11' r='6.2' stroke='url(#search-gradient)' strokeWidth='2.1' />
      <path d='M16 16L21 21' stroke='url(#search-gradient)' strokeWidth='2.1' strokeLinecap='round' />
      <defs>
        <linearGradient id='search-gradient' x1='0%' y1='0%' x2='100%' y2='100%'>
          <stop offset='0%' stopColor='#ffd600' />
          <stop offset='100%' stopColor='#ffa800' />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CompanyHeaderMock() {
  const t = useCardKitCard('equivox', 'company-page');
  const info = getCompanyPageInfo(t);
  const kpis = getCompanyPageKpis(t);

  return (
    <div className={`${styles.header} card`} aria-hidden>
      <div className={styles.line1}>
        <div className={styles.companyInfo}>
          <div className={styles.logo}>{info.logoLetter}</div>
          <div className={styles.nameSection}>
            <h1 className={styles.ticker}>{t('CompanyPageSections.CompanyHeaderMock.tickerPrefix')}{info.ticker}</h1>
            <h2 className={styles.companyName}>{info.name}</h2>
          </div>
        </div>
        <div className={styles.actions}>
          <button type='button' className={styles.actionButton} aria-hidden>
            <span className={styles.plusIcon}>+</span>
            <span>{t('CompanyPageSections.CompanyHeaderMock.watchlistButton')}</span>
          </button>
        </div>
      </div>

      <div className={styles.kpiStrip}>
        <div className={styles.kpiItem}>
          <span className={styles.kpiLabel}>{t('CompanyPageSections.CompanyHeaderMock.priceLabel')}</span>
          <span className={styles.price}>{info.price}</span>
        </div>
        {kpis.map((kpi) => (
          <div key={kpi.label} className={`${styles.kpiItem} ${kpi.spaced ? styles.kpiItemSpaced : ''}`}>
            <span className={styles.kpiLabel}>{kpi.label}</span>
            <span className={styles.kpiValue}>{kpi.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TabsMock() {
  const t = useCardKitCard('equivox', 'company-page');
  const tabs = getCompanyPageTabs(t);
  const activeTab = t('CompanyPageSections.TabsMock.activeTab');

  return (
    <div className={styles.tabNavigation} aria-hidden>
      {tabs.map((tab) => (
        <button key={tab} type='button' className={`${styles.tabButton} ${tab === activeTab ? styles.activeTab : ''}`} aria-hidden>
          {tab}
        </button>
      ))}
    </div>
  );
}

export function ChartMock() {
  const t = useCardKitCard('equivox', 'company-page');
  const timeframes = getCompanyPageTimeframes(t);

  return (
    <div className={`${styles.chartSection} card`} aria-hidden>
      <div className={styles.chartHeader}>
        <h3 className={styles.sectionTitle}>{t('CompanyPageSections.ChartMock.title')}</h3>
        <div className={styles.timeframeButtons}>
          {timeframes.map((frame, i) => (
            <button key={frame} type='button' className={`${styles.timeframeButton} ${i === 2 ? styles.timeframeActive : ''}`} aria-hidden>
              {frame}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.chartContainer} aria-hidden>
        <svg viewBox='0 0 680 250' className={styles.chartSvg}>
          <defs>
            <linearGradient id='mountain-fill-company-page' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='rgba(255,214,0,0.35)' />
              <stop offset='100%' stopColor='rgba(255,214,0,0.03)' />
            </linearGradient>
          </defs>
          <path
            d='M0 220 L40 210 L85 188 L130 168 L170 176 L212 148 L255 132 L300 122 L350 112 L390 128 L436 108 L480 96 L525 80 L566 66 L610 72 L680 40 L680 250 L0 250 Z'
            fill='url(#mountain-fill-company-page)'
          />
          <path
            d='M0 220 L40 210 L85 188 L130 168 L170 176 L212 148 L255 132 L300 122 L350 112 L390 128 L436 108 L480 96 L525 80 L566 66 L610 72 L680 40'
            className={styles.chartLine}
          />
        </svg>
      </div>
    </div>
  );
}

export function Top5IssuesEmptyMock() {
  const t = useCardKitCard('equivox', 'company-page');

  return (
    <div className={`${styles.issuesContainer} card`} aria-hidden>
      <div className={styles.titleRow}>
        <h3 className={styles.issuesTitle}>{t('CompanyPageSections.Top5IssuesEmptyMock.title')}</h3>
        <span className={styles.infoIcon}>i</span>
      </div>
      <div className={styles.emptyState}>
        <div className={styles.emptyStateIcon}>
          <SearchIconMini />
        </div>
        <h4 className={styles.emptyStateTitle}>{t('CompanyPageSections.Top5IssuesEmptyMock.emptyStateTitle')}</h4>
        <p className={styles.emptyStateDescription}>{t('CompanyPageSections.Top5IssuesEmptyMock.emptyStateDescription')}</p>
        <button className='btn btnGradient btnInteractive' type='button' aria-hidden>
          <span className='btnGradientInner'>{t('CompanyPageSections.Top5IssuesEmptyMock.analyzeButton')}</span>
        </button>
      </div>
    </div>
  );
}

export function LatestNewsMock() {
  const t = useCardKitCard('equivox', 'company-page');
  const news = getCompanyPageNews(t);

  return (
    <div className={`${styles.newsSection} card`} aria-hidden>
      <div className={styles.newsHeader}>
        <h3 className={styles.sectionTitle}>{t('CompanyPageSections.LatestNewsMock.title')}</h3>
        <button type='button' className={styles.viewAllButton} aria-hidden>
          {t('CompanyPageSections.LatestNewsMock.viewAllButton')}
        </button>
      </div>
      <div className={styles.newsPreview}>
        {news.map((headline) => (
          <article key={headline} className={`${styles.newsCard} card`}>
            <div className={styles.newsMeta}>
              <span className={styles.newsSource}>{t('CompanyPageSections.LatestNewsMock.source')}</span>
              <span className={styles.newsTime}>• {t('CompanyPageSections.LatestNewsMock.timeAgo')}</span>
            </div>
            <h4 className={styles.newsHeadline}>{headline}</h4>
            <div className={styles.newsGhost} data-animate-in='true' aria-hidden>
              <GhostLines widths={['72%']} lineClassName={styles.ghostLine} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function OwnershipMock() {
  const t = useCardKitCard('equivox', 'company-page');
  const ownership = getCompanyPageOwnership(t);

  return (
    <div className={`${styles.ownershipSection} card`} aria-hidden>
      <div className={styles.ownershipHeader}>
        <h3 className={styles.ownershipTitle}>{t('CompanyPageSections.OwnershipMock.title')}</h3>
      </div>
      <div className={styles.ownershipGrid}>
        {ownership.map((item) => (
          <div key={item.type} className={`${styles.ownershipCard} card`}>
            <h4 className={styles.ownershipType}>{item.type}</h4>
            <div className={styles.ownershipPercentage}>{item.percentage}</div>
            <p className={styles.ownershipDescription}>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
