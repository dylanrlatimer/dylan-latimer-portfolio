'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getCopy, getMockImages, IMAGE_SLOT_COUNT } from './mockData';
import styles from './SellerDashboardImagesCard3D.module.css';

function ImagePlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 24 24' fill='none' aria-hidden>
      <rect x='3' y='3' width='18' height='18' rx='4' stroke='currentColor' strokeWidth='1.6' />
      <path d='M12 8v8M8 12h8' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' />
    </svg>
  );
}

function StarIcon({ className, filled = false }: { className?: string; filled?: boolean }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill={filled ? 'currentColor' : 'none'} aria-hidden>
      <path
        d='M8 1.8 9.9 5.8l4.3.6-3.1 3 0.7 4.3L8 11.8 4.2 13.7l0.7-4.3-3.1-3 4.3-.6L8 1.8Z'
        stroke='currentColor'
        strokeWidth='1.1'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M3.5 4.5h9M6 4.5V3.5h4v1M5.5 4.5v7.5h5V4.5' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M6.5 7v3.5M9.5 7v3.5' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' />
    </svg>
  );
}

function ImageTile({
  gradient,
  isPrimary,
  primaryLabel,
}: {
  gradient: string;
  isPrimary: boolean;
  primaryLabel: string;
}) {
  return (
    <div className={styles.tile}>
      <div className={styles.tileImage} style={{ background: gradient }} />

      {isPrimary ? (
        <div className={styles.primaryBadge}>
          <StarIcon className={styles.primaryBadgeStar} filled />
          <span>{primaryLabel}</span>
        </div>
      ) : (
        <span className={`${styles.overlayButton} ${styles.overlayButtonStar}`} aria-hidden>
          <StarIcon className={styles.overlayIcon} />
        </span>
      )}

      <span className={`${styles.overlayButton} ${styles.overlayButtonTrash}`} aria-hidden>
        <TrashIcon className={styles.overlayIcon} />
      </span>
    </div>
  );
}

export function ProductImagesManagerMock() {
  const t = useCardKitCard('akuba', 'seller-dashboard-images');
  const copy = getCopy(t);
  const images = getMockImages(t);

  return (
    <section className={styles.section} aria-hidden>
      <div className={styles.sectionHeading}>
        <h3 className={styles.sectionTitle}>{copy.title}</h3>
        <p className={styles.sectionHint}>{copy.hint}</p>
      </div>

      <div className={styles.managerCard}>
        <div className={styles.grid}>
          {images.slice(0, IMAGE_SLOT_COUNT).map((image, slot) => (
            <ImageTile key={image.id} gradient={image.gradient} isPrimary={slot === 0} primaryLabel={copy.primary} />
          ))}

          <div className={styles.addMoreTile}>
            <ImagePlusIcon className={styles.addMoreIcon} />
            <span className={styles.addMoreLabel}>{copy.addMore}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
