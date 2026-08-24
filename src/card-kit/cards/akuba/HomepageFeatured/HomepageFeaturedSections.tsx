'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getFeaturedProducts, getFeaturedSellers, MARQUEE, type MockFeaturedProduct, type MockFeaturedSeller } from './mockData';
import styles from './HomepageFeaturedCard3D.module.css';

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M3.5 8h9M9 4.5 12.5 8 9 11.5' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' />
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

type MarqueeRowProps<T> = {
  items: T[];
  itemWidth: number;
  gap: number;
  speedPxPerSec: number;
  className?: string;
  renderItem: (item: T, index: number) => ReactNode;
};

function MarqueeRow<T extends { id: string }>({ items, itemWidth, gap, speedPxPerSec, className, renderItem }: MarqueeRowProps<T>) {
  const segmentRef = useRef<HTMLDivElement>(null);
  const [segmentWidth, setSegmentWidth] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const node = segmentRef.current;
    if (!node) return;

    const sync = () => setSegmentWidth(node.offsetWidth);
    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(node);
    window.addEventListener('resize', sync);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, [items.length, itemWidth, gap]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const canAnimate = segmentWidth > 0 && !prefersReducedMotion;
  const scrollDistance = segmentWidth > 0 ? segmentWidth + gap : 0;
  const durationSeconds = scrollDistance > 0 ? Math.max(scrollDistance / speedPxPerSec, 10) : 0;

  const trackStyle = {
    '--scroll-distance': `${scrollDistance}px`,
    '--scroll-duration': `${durationSeconds.toFixed(2)}s`,
    '--marquee-gap': `${gap}px`,
  } as CSSProperties;

  return (
    <div className={[styles.marqueeRoot, className].filter(Boolean).join(' ')} aria-hidden>
      <div className={styles.marqueeViewport}>
        <div className={`${styles.marqueeTrack} ${canAnimate ? styles.marqueeTrackAnimate : ''}`} style={trackStyle}>
          <div ref={segmentRef} className={styles.marqueeSegment}>
            {items.map((item, index) => (
              <div key={`${item.id}-${index}`} className={styles.marqueeItem} style={{ width: itemWidth }}>
                {renderItem(item, index)}
              </div>
            ))}
          </div>
          <div className={styles.marqueeSegment} aria-hidden>
            {items.map((item, index) => (
              <div key={`${item.id}-dup-${index}`} className={styles.marqueeItem} style={{ width: itemWidth }}>
                {renderItem(item, index)}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.marqueeFadeLeft} />
      <div className={styles.marqueeFadeRight} />
    </div>
  );
}

function MockSellerCard({
  seller,
  productCountSuffix,
  cta,
}: {
  seller: MockFeaturedSeller;
  productCountSuffix: string;
  cta: string;
}) {
  return (
    <article className={styles.sellerCard}>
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
        <span className={styles.sellerCta}>{cta}</span>
      </div>
    </article>
  );
}

function MockProductCard({ product, productMeta, currency }: { product: MockFeaturedProduct; productMeta: string; currency: string }) {
  return (
    <article className={styles.productCard}>
      <div className={styles.productMediaWrap}>
        <div className={styles.productMedia} style={{ background: product.imageGradient }} />
        <div className={styles.productFavorite}>
          <HeartIcon className={styles.productFavoriteIcon} />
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

export function FeaturedSellersSectionMock() {
  const t = useCardKitCard('akuba', 'homepage-featured');
  const featuredSellers = getFeaturedSellers(t);
  const productCountSuffix = t('HomepageFeaturedSections.MockSellerCard.productCountSuffix');
  const cta = t('HomepageFeaturedSections.MockSellerCard.cta');

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{t('HomepageFeaturedSections.FeaturedSellersSectionMock.sectionTitle')}</h2>
        <span className={styles.sectionLink}>
          {t('HomepageFeaturedSections.FeaturedSellersSectionMock.sectionLink')}
          <ArrowRightIcon className={styles.sectionLinkIcon} />
        </span>
      </div>

      <MarqueeRow
        items={featuredSellers}
        itemWidth={280}
        gap={16}
        speedPxPerSec={MARQUEE.scrollSpeedPxPerSec}
        className={styles.sellerMarquee}
        renderItem={(seller) => <MockSellerCard seller={seller} productCountSuffix={productCountSuffix} cta={cta} />}
      />
    </section>
  );
}

export function FeaturedProductsSectionMock() {
  const t = useCardKitCard('akuba', 'homepage-featured');
  const featuredProducts = getFeaturedProducts(t);
  const productMeta = t('HomepageFeaturedSections.MockProductCard.productMeta');
  const currency = t('HomepageFeaturedSections.MockProductCard.currency');

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{t('HomepageFeaturedSections.FeaturedProductsSectionMock.sectionTitle')}</h2>
        <span className={styles.sectionLink}>
          {t('HomepageFeaturedSections.FeaturedProductsSectionMock.sectionLink')}
          <ArrowRightIcon className={styles.sectionLinkIcon} />
        </span>
      </div>

      <MarqueeRow
        items={featuredProducts}
        itemWidth={118}
        gap={12}
        speedPxPerSec={MARQUEE.scrollSpeedPxPerSec}
        className={styles.productMarquee}
        renderItem={(product) => <MockProductCard product={product} productMeta={productMeta} currency={currency} />}
      />
    </section>
  );
}
