'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { FilterChip, FilterPill, MockProductTile, PaginationMock } from '../_shared/SearchMocks';
import {
  getActiveChip,
  getFilterPills,
  getResultCount,
  getSearchProducts,
  getSearchQuery,
  getSortLabel,
  PAGINATION,
} from './mockData';
import styles from './SearchProductsCard3D.module.css';

export function SearchProductsPageMock() {
  const t = useCardKitCard('akuba', 'search-products');
  const searchQuery = getSearchQuery(t);
  const resultCount = getResultCount(t);
  const filterPills = getFilterPills(t);
  const sortLabel = getSortLabel(t);
  const activeChip = getActiveChip(t);
  const searchProducts = getSearchProducts(t);
  const productMeta = t('SearchMocks.MockProductTile.productMeta');
  const currency = t('SearchMocks.MockProductTile.currency');

  return (
    <div className={styles.page} aria-hidden>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          {t('SearchProductsSections.SearchProductsPageMock.pageTitlePrefix')} &ldquo;{searchQuery}&rdquo;
        </h1>
        <div className={styles.filterBar}>
          <div className={styles.filterRow}>
            <div className={styles.filterPills}>
              {filterPills.map((label) => (
                <FilterPill key={label} label={label} />
              ))}
            </div>
            <FilterPill label={sortLabel} />
          </div>
          <div className={styles.filterChips}>
            <FilterChip label={activeChip} />
          </div>
        </div>
      </header>

      <div className={styles.results}>
        <p className={styles.resultCount}>
          {resultCount} {t('SearchProductsSections.SearchProductsPageMock.resultCountSuffix')}
        </p>
        <div className={styles.productGrid}>
          {searchProducts.map((product) => (
            <MockProductTile key={product.id} product={product} productMeta={productMeta} currency={currency} />
          ))}
        </div>
        <PaginationMock currentPage={PAGINATION.currentPage} totalPages={PAGINATION.totalPages} />
      </div>
    </div>
  );
}
