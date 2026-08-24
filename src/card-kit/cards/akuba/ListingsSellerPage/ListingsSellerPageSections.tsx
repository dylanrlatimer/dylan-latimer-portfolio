'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { FilterPill, MockProductTile, PaginationMock } from '../_shared/SearchMocks';
import { getFilterPills, getMockProducts, getMockReviews, getMockSeller, getSortLabel, PAGINATION } from './mockData';
import styles from './ListingsSellerPageCard3D.module.css';

function StarIcon({ className, filled }: { className?: string; filled?: boolean }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill={filled ? 'currentColor' : 'none'} aria-hidden>
      <path
        d='M8 2.2 9.55 5.9l4 .35-3.05 2.6.95 3.9L8 10.75 4.55 12.75l.95-3.9-3.05-2.6 4-.35L8 2.2Z'
        stroke='currentColor'
        strokeWidth='1.1'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function DotsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='currentColor' aria-hidden>
      <circle cx='3' cy='8' r='1.25' />
      <circle cx='8' cy='8' r='1.25' />
      <circle cx='13' cy='8' r='1.25' />
    </svg>
  );
}

function VerifiedIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='8' cy='8' r='6.25' fill='currentColor' />
      <path d='m5.1 8 1.6 1.6 3.8-3.8' stroke='#ffffff' strokeWidth='1.35' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M8 8.25a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 1.75a4.75 4.75 0 0 0-4.75 4.75c0 3.56 4.75 8.5 4.75 8.5s4.75-4.94 4.75-8.5A4.75 4.75 0 0 0 8 1.75Z'
        stroke='currentColor'
        strokeWidth='1.25'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className={styles.starRow}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={styles.starIcon} filled={i < Math.round(rating)} />
      ))}
    </span>
  );
}

export function ListingsSellerPageMock() {
  const t = useCardKitCard('akuba', 'listings-seller');
  const mockSeller = getMockSeller(t);
  const filterPills = getFilterPills(t);
  const sortLabel = getSortLabel(t);
  const mockProducts = getMockProducts(t);
  const mockReviews = getMockReviews(t);
  const productMeta = t('SearchMocks.MockProductTile.productMeta');
  const currency = t('SearchMocks.MockProductTile.currency');
  const reviewsSuffix = t('ListingsSellerPageSections.ListingsSellerPageMock.reviewsSuffix');

  return (
    <div className={styles.page} aria-hidden>
      <article className={styles.sellerHeader}>
        <div className={styles.bannerWrap}>
          <div className={styles.banner} style={{ background: mockSeller.bannerGradient }} />
          <div className={styles.logoAnchor}>
            <div className={styles.logo} style={{ background: mockSeller.logoGradient }} />
          </div>
        </div>

        <div className={styles.sellerBody}>
          <div className={styles.titleRow}>
            <h1 className={styles.businessName}>
              <span>{mockSeller.businessName}</span>
              <VerifiedIcon className={styles.verifiedBadge} />
            </h1>
            <span className={styles.optionsButton}>
              <DotsIcon className={styles.optionsIcon} />
            </span>
          </div>

          <p className={styles.ratingSummary}>
            <StarRating rating={mockSeller.rating} />
            <span>
              {mockSeller.rating.toFixed(1)} · {mockSeller.reviewCount} {reviewsSuffix}
            </span>
          </p>

          <div className={styles.aboutBlock}>
            <div className={styles.aboutViewport}>
              <p className={styles.aboutText}>{mockSeller.description}</p>
            </div>
            <span className={styles.readMore}>{t('ListingsSellerPageSections.ListingsSellerPageMock.readMore')}</span>
          </div>

          <p className={styles.market}>
            <MapPinIcon className={styles.marketIcon} />
            <span>{mockSeller.market}</span>
          </p>

          <div className={styles.contacts}>
            {mockSeller.contactMethods.map((method) => (
              <div key={method.id} className={styles.contactRow}>
                <span className={styles.contactValue}>{method.value}</span>
                {method.isPrimary ? (
                  <span className={styles.contactPrimary}>{t('ListingsSellerPageSections.ListingsSellerPageMock.primaryBadge')}</span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </article>

      <section className={styles.sectionCard}>
        <div className={styles.reviewsTop}>
          <h2 className={styles.sectionTitle}>{t('ListingsSellerPageSections.ListingsSellerPageMock.sellerReviewsTitle')}</h2>
          <span className={styles.writeReviewButton}>{t('ListingsSellerPageSections.ListingsSellerPageMock.writeReviewButton')}</span>
        </div>

        <ul className={styles.reviewList}>
          {mockReviews.map((review) => (
            <li key={review.id} className={styles.reviewItem}>
              <div className={styles.reviewAvatar}>{review.name.charAt(0)}</div>
              <div className={styles.reviewBody}>
                <div className={styles.reviewMeta}>
                  <span className={styles.reviewName}>{review.name}</span>
                  <time className={styles.reviewDate}>{review.date}</time>
                </div>
                <StarRating rating={review.rating} />
                <div className={styles.reviewTextBlock}>
                  <div className={styles.reviewTextViewport}>
                    <p className={styles.reviewText}>{review.body}</p>
                  </div>
                  {review.truncated ? (
                    <span className={styles.readMore}>{t('ListingsSellerPageSections.ListingsSellerPageMock.readMore')}</span>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.listingsSection}>
        <div className={styles.listingsHeader}>
          <h2 className={styles.listingsTitle}>{t('ListingsSellerPageSections.ListingsSellerPageMock.productsTitle')}</h2>
          <span className={styles.listingsCount}>
            {mockSeller.productCount} {t('ListingsSellerPageSections.ListingsSellerPageMock.listingsCountSuffix')}
          </span>
        </div>

        <div className={styles.filterRow}>
          <div className={styles.filterPills}>
            {filterPills.map((label) => (
              <FilterPill key={label} label={label} />
            ))}
          </div>
          <FilterPill label={sortLabel} />
        </div>

        <div className={styles.productGrid}>
          {mockProducts.map((product) => (
            <MockProductTile key={product.id} product={product} productMeta={productMeta} currency={currency} />
          ))}
        </div>

        <PaginationMock currentPage={PAGINATION.currentPage} totalPages={PAGINATION.totalPages} />
      </section>
    </div>
  );
}
