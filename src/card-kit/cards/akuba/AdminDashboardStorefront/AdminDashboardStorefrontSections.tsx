'use client';

import type { ReactNode } from 'react';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import {
  getMockCategories,
  getMockFeaturedProducts,
  getMockFeaturedSellers,
  getMockHeaderHidden,
  getMockStats,
  getMockTrustIndicators,
  getMockWhyChoose,
  getStorefrontSidebar,
  getStorefrontViews,
  getViewCopy,
  type StorefrontViewId,
} from './mockData';
import { useStorefrontAnimation } from './useStorefrontAnimation';
import styles from './AdminDashboardStorefrontCard3D.module.css';

function ArrowUpDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M5 3.5v9M3.5 8 5 6.5 6.5 8M11 12.5v-9M12.5 8 11 9.5 9.5 8'
        stroke='currentColor'
        strokeWidth='1.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function LayoutListIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M3 4.5h10M3 8h10M3 11.5h6' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M8 1.8 9.9 5.8l4.3.6-3.1 3 0.7 4.3L8 11.8 4.2 13.7l0.7-4.3-3.1-3 4.3-.6L8 1.8Z' stroke='currentColor' strokeWidth='1.1' strokeLinejoin='round' />
    </svg>
  );
}

function StoreIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M2.5 6.5 8 3.5l5.5 3v7H2.5v-7Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <path d='M5.5 13.5V9h5v4.5' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
    </svg>
  );
}

function BarChartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M3.5 12.5V8M8 12.5V4.5M12.5 12.5V6.5' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M1.5 8s2.5-4 6.5-4 6.5 4 6.5 4-2.5 4-6.5 4S1.5 8 1.5 8Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <circle cx='8' cy='8' r='1.8' stroke='currentColor' strokeWidth='1.2' />
    </svg>
  );
}

function HelpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='8' cy='8' r='5.8' stroke='currentColor' strokeWidth='1.2' />
      <path d='M6.2 6.1A1.8 1.8 0 0 1 8 4.8c1 0 1.8.7 1.8 1.6 0 1.4-1.8 1.5-1.8 2.9M8 11.8v.1' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function DragHandleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='5.5' cy='4.5' r='0.9' fill='currentColor' />
      <circle cx='10.5' cy='4.5' r='0.9' fill='currentColor' />
      <circle cx='5.5' cy='8' r='0.9' fill='currentColor' />
      <circle cx='10.5' cy='8' r='0.9' fill='currentColor' />
      <circle cx='5.5' cy='11.5' r='0.9' fill='currentColor' />
      <circle cx='10.5' cy='11.5' r='0.9' fill='currentColor' />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M8 4v8M4 8h8' stroke='currentColor' strokeWidth='1.3' strokeLinecap='round' />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='m4.5 4.5 7 7M11.5 4.5l-7 7' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

const NAV_ICONS = {
  arrowUpDown: ArrowUpDownIcon,
  layoutList: LayoutListIcon,
  star: StarIcon,
  store: StoreIcon,
  barChart: BarChartIcon,
  eye: EyeIcon,
  help: HelpIcon,
} as const;

function PanelHeader({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className={styles.panelHeader}>
      <div className={styles.panelHeaderText}>
        <h2 className={styles.panelTitle}>{title}</h2>
        <p className={styles.panelDescription}>{description}</p>
      </div>
      {action}
    </div>
  );
}

function CardFooter({ saveLabel }: { saveLabel?: string }) {
  const t = useCardKitCard('akuba', 'admin-storefront');

  return (
    <div className={styles.cardFooter}>
      <span className={styles.footerButtonSecondary}>{t('AdminDashboardStorefrontSections.CardFooter.reset')}</span>
      <span className={styles.footerButtonPrimary}>
        {saveLabel ?? t('AdminDashboardStorefrontSections.CardFooter.saveChanges')}
      </span>
    </div>
  );
}

function SortRow({ index, title, subtitle, gradient, trailing }: { index?: number; title: string; subtitle?: string; gradient: string; trailing?: ReactNode }) {
  return (
    <div className={styles.sortRow}>
      <DragHandleIcon className={styles.dragHandle} />
      {index !== undefined ? <span className={styles.rowIndex}>{index}</span> : null}
      <div className={styles.rowThumb} style={{ background: gradient }} />
      <div className={styles.rowBody}>
        <p className={styles.rowTitle}>{title}</p>
        {subtitle ? <p className={styles.rowSubtitle}>{subtitle}</p> : null}
      </div>
      {trailing}
    </div>
  );
}

function CategoryOrderPanel() {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const copy = getViewCopy(t).categoryOrder;
  const categories = getMockCategories(t);

  return (
    <div className={styles.panelContent}>
      <PanelHeader title={copy.title} description={copy.description} />
      <div className={styles.card}>
        <div className={styles.cardMetaBar}>{copy.count}</div>
        <div className={styles.cardBody}>
          {categories.map((category, index) => (
            <SortRow key={category.slug} index={index + 1} title={category.name} subtitle={category.slug} gradient={category.gradient} />
          ))}
        </div>
        <CardFooter />
      </div>
    </div>
  );
}

function HeaderOrderPanel() {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const copy = getViewCopy(t).headerOrder;
  const categories = getMockCategories(t);
  const headerHidden = getMockHeaderHidden(t);

  return (
    <div className={styles.panelContent}>
      <PanelHeader title={copy.title} description={copy.description} />
      <div className={styles.card}>
        <div className={styles.cardSection}>
          <h3 className={styles.cardSectionTitle}>{copy.shownTitle}</h3>
          <div className={styles.cardBodyTight}>
            {categories.slice(0, 1).map((category, index) => (
              <SortRow
                key={category.slug}
                index={index + 1}
                title={category.name}
                gradient={category.gradient}
                trailing={<CloseIcon className={styles.rowActionIcon} />}
              />
            ))}
          </div>
        </div>
        <div className={styles.cardSection}>
          <h3 className={styles.cardSectionTitle}>{copy.hiddenTitle}</h3>
          {headerHidden.map((category) => (
            <div key={category.name} className={styles.staticRow}>
              <div className={styles.rowThumb} style={{ background: category.gradient }} />
              <div className={styles.rowBody}>
                <p className={styles.rowTitle}>{category.name}</p>
              </div>
              <span className={styles.addToHeaderButton}>
                <PlusIcon className={styles.addToHeaderIcon} />
                {t('AdminDashboardStorefrontSections.HeaderOrderPanel.addToHeader')}
              </span>
            </div>
          ))}
        </div>
        <CardFooter />
      </div>
    </div>
  );
}

function FeaturedProductsPanel() {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const copy = getViewCopy(t).featuredProducts;
  const products = getMockFeaturedProducts(t);

  return (
    <div className={styles.panelContent}>
      <PanelHeader
        title={copy.title}
        description={copy.description}
        action={
          <span className={styles.addButton}>
            <PlusIcon className={styles.addButtonIcon} />
            {copy.add}
          </span>
        }
      />
      <div className={styles.card}>
        <div className={styles.cardBody}>
          {products.map((product, index) => (
            <SortRow
              key={product.title}
              index={index + 1}
              title={product.title}
              subtitle={product.meta}
              gradient={product.gradient}
              trailing={
                <div className={styles.rowTrailing}>
                  <span className={styles.visibilityDot} />
                  <CloseIcon className={styles.rowActionIcon} />
                </div>
              }
            />
          ))}
        </div>
        <CardFooter />
      </div>
    </div>
  );
}

function FeaturedSellersPanel() {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const copy = getViewCopy(t).featuredSellers;
  const sellers = getMockFeaturedSellers(t);
  const productsSuffix = t('AdminDashboardStorefrontSections.FeaturedSellersPanel.productsSuffix');

  return (
    <div className={styles.panelContent}>
      <PanelHeader
        title={copy.title}
        description={copy.description}
        action={
          <span className={styles.addButton}>
            <PlusIcon className={styles.addButtonIcon} />
            {copy.add}
          </span>
        }
      />
      <div className={styles.card}>
        <div className={styles.cardBody}>
          {sellers.map((seller, index) => (
            <SortRow
              key={seller.name}
              index={index + 1}
              title={seller.name}
              subtitle={`${seller.location} · ${seller.products} ${productsSuffix}`}
              gradient={seller.gradient}
              trailing={
                <div className={styles.rowTrailing}>
                  <span className={styles.statusPill}>{seller.status}</span>
                  <CloseIcon className={styles.rowActionIcon} />
                </div>
              }
            />
          ))}
        </div>
        <CardFooter />
      </div>
    </div>
  );
}

function StatsPanel() {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const stats = getMockStats(t);

  return (
    <div className={styles.panelContent}>
      <PanelHeader title={stats.title} description={stats.description} />
      <div className={styles.card}>
        <div className={styles.formBody}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{t('AdminDashboardStorefrontSections.StatsPanel.vendorCountLabel')}</span>
            <span className={styles.fieldInput}>{stats.vendorCount}</span>
          </label>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{t('AdminDashboardStorefrontSections.StatsPanel.productCountLabel')}</span>
            <span className={styles.fieldInput}>{stats.productCount}</span>
          </label>
        </div>
        <CardFooter saveLabel={t('AdminDashboardStorefrontSections.CardFooter.save')} />
      </div>
    </div>
  );
}

function ToggleRow({ label, on }: { label: string; on: boolean }) {
  return (
    <div className={styles.toggleRow}>
      <span className={styles.toggleLabel}>{label}</span>
      <span className={on ? styles.toggleOn : styles.toggleOff} aria-hidden>
        <span className={styles.toggleKnob} />
      </span>
    </div>
  );
}

function TrustIndicatorsPanel() {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const trustIndicators = getMockTrustIndicators(t);

  return (
    <div className={styles.panelContent}>
      <PanelHeader title={trustIndicators.title} description={trustIndicators.description} />
      <div className={styles.card}>
        <div className={styles.toggleList}>
          {trustIndicators.items.map((item) => (
            <ToggleRow key={item.label} label={item.label} on={item.on} />
          ))}
        </div>
        <CardFooter saveLabel={t('AdminDashboardStorefrontSections.CardFooter.save')} />
      </div>
    </div>
  );
}

function WhyChoosePanel() {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const whyChoose = getMockWhyChoose(t);

  return (
    <div className={styles.panelContent}>
      <PanelHeader title={whyChoose.title} description={whyChoose.description} />
      <div className={styles.card}>
        <div className={styles.toggleList}>
          {whyChoose.items.map((item) => (
            <ToggleRow key={item.label} label={item.label} on={item.on} />
          ))}
        </div>
        <CardFooter saveLabel={t('AdminDashboardStorefrontSections.CardFooter.save')} />
      </div>
    </div>
  );
}

const PANELS: Record<StorefrontViewId, () => ReactNode> = {
  'category-order': CategoryOrderPanel,
  'header-order': HeaderOrderPanel,
  'featured-products': FeaturedProductsPanel,
  'featured-sellers': FeaturedSellersPanel,
  stats: StatsPanel,
  'trust-indicators': TrustIndicatorsPanel,
  'why-choose-akuba': WhyChoosePanel,
};

function StorefrontSidebarMock({ activeIndex, views }: { activeIndex: number; views: ReturnType<typeof getStorefrontViews> }) {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const sidebar = getStorefrontSidebar(t);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarTitle}>{sidebar.title}</h2>
        <p className={styles.sidebarDescription}>{sidebar.description}</p>
      </div>

      <nav className={styles.sidebarNav}>
        <ul className={styles.navList}>
          {views.map((item, index) => {
            const Icon = NAV_ICONS[item.icon];

            return (
              <li key={item.id}>
                <span className={index === activeIndex ? styles.navItemActive : styles.navItem}>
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

export function AdminStorefrontMock() {
  const t = useCardKitCard('akuba', 'admin-storefront');
  const storefrontViews = getStorefrontViews(t);
  const { activeIndex, activeView, panelVisible } = useStorefrontAnimation(storefrontViews);
  const Panel = PANELS[activeView.id];

  return (
    <div className={styles.splitView} aria-hidden>
      <StorefrontSidebarMock activeIndex={activeIndex} views={storefrontViews} />
      <div className={styles.detailViewport}>
        <div className={`${styles.panelViewport} ${panelVisible ? styles.panelVisible : styles.panelHidden}`}>
          <Panel />
        </div>
      </div>
    </div>
  );
}
