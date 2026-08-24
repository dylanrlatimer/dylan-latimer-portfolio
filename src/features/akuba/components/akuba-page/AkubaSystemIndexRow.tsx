'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronLeftIcon } from '@/common/icons';
import { revealSlide } from '@/common/reveal';
import { akubaFeaturePath, type AkubaFeatureSlug } from '@/features/akuba/lib/akubaFeatures';
import styles from './AkubaSystemIndexRow.module.css';

type Props = {
  slug: AkubaFeatureSlug;
  index: number;
  revealIndex: number;
};

export default function AkubaSystemIndexRow({ slug, index, revealIndex }: Props) {
  const t = useTranslations('Akuba.features');
  const number = String(index + 1).padStart(2, '0');

  return (
    <li className={styles.item}>
      <Link href={akubaFeaturePath(slug)} className={`${styles.row} reveal-slide`} style={revealSlide('left', revealIndex)}>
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
