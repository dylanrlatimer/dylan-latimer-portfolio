'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getBreadcrumb, getMockProduct, getMockReviews } from './mockData';
import styles from './ListingsProductPageCard3D.module.css';

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M10 4 6 8l4 4' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M6 4l4 4-4 4' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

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

function MessageIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M2.75 3.5h10.5a1 1 0 0 1 1 1v5.5a1 1 0 0 1-1 1H6.2L3.5 13.1V4.5a1 1 0 0 1 1-1Z'
        stroke='currentColor'
        strokeWidth='1.25'
        strokeLinejoin='round'
      />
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

function StarRating({ rating }: { rating: number }) {
  return (
    <span className={styles.starRow}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={styles.starIcon} filled={i < Math.round(rating)} />
      ))}
    </span>
  );
}

export function ListingsProductPageMock() {
  const t = useCardKitCard('akuba', 'listings-product');
  const breadcrumb = getBreadcrumb(t);
  const mockProduct = getMockProduct(t);
  const mockReviews = getMockReviews(t);
  const { seller } = mockProduct;
  const reviewsSuffix = t('ListingsProductPageSections.ListingsProductPageMock.reviewsSuffix');
  const detailLabels = {
    category: t('ListingsProductPageSections.ListingsProductPageMock.detailLabels.category'),
    origin: t('ListingsProductPageSections.ListingsProductPageMock.detailLabels.origin'),
    size: t('ListingsProductPageSections.ListingsProductPageMock.detailLabels.size'),
    availability: t('ListingsProductPageSections.ListingsProductPageMock.detailLabels.availability'),
    market: t('ListingsProductPageSections.ListingsProductPageMock.detailLabels.market'),
  };

  return (
    <div className={styles.page} aria-hidden>
      <nav className={styles.breadcrumb}>
        {breadcrumb.map((crumb, index) => (
          <span key={crumb} className={styles.breadcrumbItem}>
            {index > 0 ? <ChevronRightIcon className={styles.breadcrumbSep} /> : null}
            <span className={index === breadcrumb.length - 1 ? styles.breadcrumbCurrent : styles.breadcrumbLink}>{crumb}</span>
          </span>
        ))}
      </nav>

      <div className={styles.hero}>
        <div className={styles.gallery}>
          <div className={styles.galleryMain} style={{ background: mockProduct.imageGradient }}>
            <span className={styles.galleryNavPrev}>
              <ChevronLeftIcon className={styles.galleryNavIcon} />
            </span>
            <span className={styles.galleryNavNext}>
              <ChevronRightIcon className={styles.galleryNavIcon} />
            </span>
          </div>
          <div className={styles.galleryThumbs}>
            {mockProduct.thumbGradients.map((gradient, index) => (
              <div
                key={gradient}
                className={index === 0 ? styles.galleryThumbActive : styles.galleryThumb}
                style={{ background: gradient }}
              />
            ))}
          </div>
        </div>

        <div className={styles.primaryInfo}>
          <div className={styles.titleRow}>
            <h1 className={styles.productTitle}>{mockProduct.title}</h1>
            <span className={styles.optionsButton}>
              <DotsIcon className={styles.optionsIcon} />
            </span>
          </div>

          <p className={styles.price}>
            {mockProduct.price}
            <span className={styles.currency}>{mockProduct.currency}</span>
          </p>

          <span className={styles.contactButton}>
            <MessageIcon className={styles.contactButtonIcon} />
            {t('ListingsProductPageSections.ListingsProductPageMock.contactButton')}
          </span>

          <div className={styles.divider} />

          <div className={styles.sellerRow}>
            <div className={styles.sellerLogo} style={{ background: seller.logoGradient }} />
            <div className={styles.sellerMeta}>
              <p className={styles.sellerName}>
                <span>{seller.name}</span>
                <VerifiedIcon className={styles.verifiedBadge} />
              </p>
              <p className={styles.sellerRating}>
                <StarRating rating={seller.rating} />
                <span>
                  {seller.rating.toFixed(1)} · {seller.reviewCount} {reviewsSuffix}
                </span>
              </p>
            </div>
          </div>

          <div className={styles.divider} />

          <section className={styles.heroDetails}>
            <h2 className={styles.heroDetailsTitle}>{t('ListingsProductPageSections.ListingsProductPageMock.detailsTitle')}</h2>
            <dl className={styles.heroDetailsList}>
              <div className={styles.heroDetailsRow}>
                <dt>{detailLabels.category}</dt>
                <dd>{mockProduct.category}</dd>
              </div>
              <div className={styles.heroDetailsRow}>
                <dt>{detailLabels.origin}</dt>
                <dd>
                  <span className={styles.originValue}>
                    <span>{mockProduct.originFlag}</span>
                    <span>{mockProduct.origin}</span>
                  </span>
                </dd>
              </div>
              <div className={styles.heroDetailsRow}>
                <dt>{detailLabels.size}</dt>
                <dd>{mockProduct.size}</dd>
              </div>
              <div className={styles.heroDetailsRow}>
                <dt>{detailLabels.availability}</dt>
                <dd>{mockProduct.availability}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      <section className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>{t('ListingsProductPageSections.ListingsProductPageMock.aboutTitle')}</h2>
        <p className={styles.description}>{mockProduct.description}</p>
      </section>

      <section className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>{t('ListingsProductPageSections.ListingsProductPageMock.productDetailsTitle')}</h2>
        <dl className={styles.detailsList}>
          <div className={styles.detailsRow}>
            <dt>{detailLabels.category}</dt>
            <dd>{mockProduct.category}</dd>
          </div>
          <div className={styles.detailsRow}>
            <dt>{detailLabels.origin}</dt>
            <dd>
              <span className={styles.originValue}>
                <span>{mockProduct.originFlag}</span>
                <span>{mockProduct.origin}</span>
              </span>
            </dd>
          </div>
          <div className={styles.detailsRow}>
            <dt>{detailLabels.size}</dt>
            <dd>{mockProduct.size}</dd>
          </div>
          <div className={styles.detailsRow}>
            <dt>{detailLabels.availability}</dt>
            <dd>{mockProduct.availability}</dd>
          </div>
          <div className={styles.detailsRow}>
            <dt>{detailLabels.market}</dt>
            <dd>{mockProduct.market}</dd>
          </div>
        </dl>
      </section>

      <section className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>{t('ListingsProductPageSections.ListingsProductPageMock.sellerReviewsTitle')}</h2>

        <div className={styles.reviewsHeader}>
          <div className={styles.reviewsSeller}>
            <div className={styles.sellerLogo} style={{ background: seller.logoGradient }} />
            <div className={styles.sellerMeta}>
              <p className={styles.sellerName}>{seller.name}</p>
              <p className={styles.sellerRating}>
                <StarIcon className={styles.sellerStar} filled />
                <span>
                  {seller.rating.toFixed(1)} · {seller.reviewCount} {reviewsSuffix}
                </span>
              </p>
            </div>
          </div>
          <span className={styles.writeReviewButton}>{t('ListingsProductPageSections.ListingsProductPageMock.writeReviewButton')}</span>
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
                    <span className={styles.readMore}>{t('ListingsProductPageSections.ListingsProductPageMock.readMore')}</span>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
