'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronLeftIcon } from '@/common/icons';
import { revealSlide } from '@/common/reveal';
import { equivoxV1FeaturePath, type EquivoxV1FeatureSlug } from '@/features/equivox/lib/equivoxV1Features';
import styles from './EquivoxV1SystemIndexRow.module.css';

type Props = {
  slug: EquivoxV1FeatureSlug;
  index: number;
  revealIndex: number;
};

export default function EquivoxV1SystemIndexRow({ slug, index, revealIndex }: Props) {
  const t = useTranslations('EquivoxV1.features');
  const number = String(index + 1).padStart(2, '0');

  return (
    <li className={styles.item}>
      <Link href={equivoxV1FeaturePath(slug)} className={`${styles.row} reveal-slide`} style={revealSlide('left', revealIndex)}>
        <span className={styles.number} aria-hidden>
          {number}
        </span>
        <span className={styles.body}>
          <span className={styles.title}>{t(`${slug}.title`)}</span>
          <span className={styles.description}>{t(`${slug}.summary`)}</span>
        </span>
        <ChevronLeftIcon className={styles.chevron} width={16} height={16} aria-hidden />
      </Link>
    </li>
  );
}
