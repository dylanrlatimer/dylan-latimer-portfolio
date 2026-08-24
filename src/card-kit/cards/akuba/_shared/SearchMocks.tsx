import styles from './SearchMocks.module.css';

export type MockSearchProduct = {
  id: string;
  title: string;
  price: string;
  imageGradient: string;
};

export type MockSearchSeller = {
  id: string;
  businessName: string;
  market: string;
  productCount: number;
  bannerGradient: string;
  logoGradient: string;
  rating: string;
};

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

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M4 6l4 4 4-4' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' />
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

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='currentColor' aria-hidden>
      <path d='M8 1.5 9.82 5.9l4.68.38-3.56 3.07 1.08 4.58L8 11.9l-3.02 2.03 1.08-4.58-3.56-3.07 4.68-.38L8 1.5Z' />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M8 13.5S2.5 9.75 2.5 6.25A3.25 3.25 0 0 1 8 4.1a3.25 3.25 0 0 1 5.5 2.15C13.5 9.75 8 13.5 8 13.5Z'
        stroke='currentColor'
        strokeWidth='1.25'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' />
    </svg>
  );
}

type PaginationMockProps = {
  currentPage: number;
  totalPages: number;
};

export function PaginationMock({ currentPage, totalPages }: PaginationMockProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className={styles.pagination} aria-hidden>
      <span className={styles.paginationButton}>
        <ChevronLeftIcon className={styles.paginationIcon} />
      </span>
      {pages.map((page) => (
        <span key={page} className={page === currentPage ? styles.paginationPageActive : styles.paginationPage}>
          {page}
        </span>
      ))}
      <span className={styles.paginationButton}>
        <ChevronRightIcon className={styles.paginationIcon} />
      </span>
    </nav>
  );
}

type FilterPillProps = {
  label: string;
  active?: boolean;
};

export function FilterPill({ label, active = false }: FilterPillProps) {
  return (
    <span className={active ? `${styles.filterPill} ${styles.filterPillActive}` : styles.filterPill}>
      {label}
      <ChevronDownIcon className={styles.filterPillIcon} />
    </span>
  );
}

export function FilterChip({ label }: { label: string }) {
  return (
    <span className={styles.filterChip}>
      {label}
      <CloseIcon className={styles.filterChipRemove} />
    </span>
  );
}

export function MockProductTile({
  product,
  favorited = false,
  productMeta,
  currency,
}: {
  product: MockSearchProduct;
  favorited?: boolean;
  productMeta: string;
  currency: string;
}) {
  return (
    <article className={styles.productCard}>
      <div className={styles.productMediaWrap}>
        <div className={styles.productMedia} style={{ background: product.imageGradient }} />
        <div className={favorited ? `${styles.productFavorite} ${styles.productFavoriteActive}` : styles.productFavorite}>
          <HeartIcon className={favorited ? `${styles.productFavoriteIcon} ${styles.productFavoriteIconActive}` : styles.productFavoriteIcon} />
        </div>
      </div>
      <div className={styles.productBody}>
        <h3 className={styles.productTitle}>{product.title}</h3>
        <p className={styles.productMeta}>{productMeta}</p>
        <p className={styles.productPrice}>
          {product.price}
          <span className={styles.productCurrency}>{currency}</span>
        </p>
      </div>
    </article>
  );
}

export function MockSellerTile({
  seller,
  compact = false,
  productCountSuffix,
  cta,
}: {
  seller: MockSearchSeller;
  compact?: boolean;
  productCountSuffix: string;
  cta: string;
}) {
  return (
    <article className={compact ? `${styles.sellerCard} ${styles.sellerCardCompact}` : styles.sellerCard}>
      <div className={styles.sellerBannerWrap}>
        <div className={styles.sellerBanner} style={{ background: seller.bannerGradient }} />
        <div className={styles.sellerLogoAnchor}>
          <div className={styles.sellerLogo} style={{ background: seller.logoGradient }} />
        </div>
      </div>
      <div className={styles.sellerBody}>
        <div className={styles.sellerMeta}>
          <h3 className={styles.sellerName}>{seller.businessName}</h3>
          <p className={styles.sellerLocation}>
            <MapPinIcon className={styles.sellerLocationIcon} />
            <span>{seller.market}</span>
          </p>
          <p className={styles.sellerCount}>
            {seller.productCount}
            {productCountSuffix}
          </p>
          <p className={styles.sellerRating}>
            <StarIcon className={styles.sellerStar} />
            <span>{seller.rating}</span>
          </p>
        </div>
        <div className={styles.sellerCtaWrap}>
          <span className={styles.sellerCta}>{cta}</span>
        </div>
      </div>
    </article>
  );
}
