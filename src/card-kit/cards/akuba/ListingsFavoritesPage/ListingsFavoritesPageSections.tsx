'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { FilterChip, FilterPill, MockProductTile, PaginationMock } from '../_shared/SearchMocks';
import { getActiveChip, getFavoriteProducts, getFilterPills, getProductCount, getSortLabel, PAGINATION } from './mockData';
import styles from './ListingsFavoritesPageCard3D.module.css';

export function ListingsFavoritesPageMock() {
  const t = useCardKitCard('akuba', 'listings-favorites');
  const filterPills = getFilterPills(t);
  const sortLabel = getSortLabel(t);
  const activeChip = getActiveChip(t);
  const productCount = getProductCount(t);
  const favoriteProducts = getFavoriteProducts(t);
  const productMeta = t('SearchMocks.MockProductTile.productMeta');
  const currency = t('SearchMocks.MockProductTile.currency');

  return (
    <div className={styles.page} aria-hidden>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>{t('ListingsFavoritesPageSections.ListingsFavoritesPageMock.pageTitle')}</h1>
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
        <div className={styles.listingHeader}>
          <h2 className={styles.listingTitle}>{t('ListingsFavoritesPageSections.ListingsFavoritesPageMock.listingTitle')}</h2>
          <p className={styles.listingCount}>
            {productCount} {t('ListingsFavoritesPageSections.ListingsFavoritesPageMock.productCountSuffix')}
          </p>
        </div>
        <div className={styles.productGrid}>
          {favoriteProducts.map((product) => (
            <MockProductTile key={product.id} product={product} favorited productMeta={productMeta} currency={currency} />
          ))}
        </div>
        <PaginationMock currentPage={PAGINATION.currentPage} totalPages={PAGINATION.totalPages} />
      </div>
    </div>
  );
}
