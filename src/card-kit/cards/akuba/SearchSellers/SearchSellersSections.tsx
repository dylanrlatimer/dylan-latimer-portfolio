'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { FilterChip, FilterPill, MockSellerTile, PaginationMock } from '../_shared/SearchMocks';
import { getActiveChip, getMarketFilterLabel, getResultCount, getSearchQuery, getSearchSellers, PAGINATION } from './mockData';
import styles from './SearchSellersCard3D.module.css';

export function SearchSellersPageMock() {
  const t = useCardKitCard('akuba', 'search-sellers');
  const searchQuery = getSearchQuery(t);
  const resultCount = getResultCount(t);
  const marketFilterLabel = getMarketFilterLabel(t);
  const activeChip = getActiveChip(t);
  const searchSellers = getSearchSellers(t);
  const productCountSuffix = t('SearchMocks.MockSellerTile.productCountSuffix');
  const cta = t('SearchMocks.MockSellerTile.cta');

  return (
    <div className={styles.page} aria-hidden>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          {t('SearchSellersSections.SearchSellersPageMock.pageTitlePrefix')} &ldquo;{searchQuery}&rdquo;
        </h1>
        <div className={styles.filterBar}>
          <div className={styles.filterPills}>
            <FilterPill label={marketFilterLabel} />
          </div>
          <div className={styles.filterChips}>
            <FilterChip label={activeChip} />
          </div>
        </div>
      </header>

      <div className={styles.results}>
        <p className={styles.resultCount}>
          {resultCount} {t('SearchSellersSections.SearchSellersPageMock.resultCountSuffix')}
        </p>
        <div className={styles.sellerGrid}>
          {searchSellers.map((seller) => (
            <MockSellerTile key={seller.id} seller={seller} compact productCountSuffix={productCountSuffix} cta={cta} />
          ))}
        </div>
        <PaginationMock currentPage={PAGINATION.currentPage} totalPages={PAGINATION.totalPages} />
      </div>
    </div>
  );
}
