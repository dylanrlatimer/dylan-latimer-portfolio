'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronLeftIcon } from '@/common/icons';
import { RevealSection, revealSlide } from '@/common/reveal';
import { equivoxV1FeaturePath, getEquivoxV1FeatureNeighbors, type EquivoxV1FeatureSlug } from '@/features/equivox/lib/equivoxV1Features';
import { MainColumn } from '@/common/ui/MainColumn';
import s from './EquivoxV1FeaturePage.module.css';

const bottomNavRevealStyle = { '--sr-stagger-step': '0.08s' } as CSSProperties;

export type EquivoxV1FeatureBottomNavProps = {
  slug: EquivoxV1FeatureSlug;
  featureNav?: boolean;
  marginTopPx?: number;
};

export default function EquivoxV1FeatureBottomNav({ slug, featureNav = true, marginTopPx }: EquivoxV1FeatureBottomNavProps) {
  const tFeatures = useTranslations('EquivoxV1.features');
  const tCommon = useTranslations('Common');
  const neighbors = featureNav ? getEquivoxV1FeatureNeighbors(slug) : null;

  // TODO: There will always be neighbors, null should not even be possible.
  if (!neighbors) return null;

  return (
    <nav
      className={s.featureNav}
      style={marginTopPx != null ? { marginTop: marginTopPx } : undefined}
      aria-label={tCommon('featureNavFooterAriaLabel')}>
      <RevealSection threshold={0} style={bottomNavRevealStyle}>
        <MainColumn>
          <div className={s.featureNav__row}>
            <div className={`${s.featureNav__sideStart} reveal-slide`} style={revealSlide('up', 0)}>
              <Link href={equivoxV1FeaturePath(neighbors.prev)} className={s.featureNav__link}>
                <ChevronLeftIcon className={s.featureNav__chevron} width={20} height={20} />
                <span>{tCommon('previous', { title: tFeatures(`${neighbors.prev}.title`) })}</span>
              </Link>
            </div>
            <div className={`${s.featureNav__sideEnd} reveal-slide`} style={revealSlide('up', 1)}>
              <Link href={equivoxV1FeaturePath(neighbors.next)} className={s.featureNav__link}>
                <span>{tCommon('next', { title: tFeatures(`${neighbors.next}.title`) })}</span>
                <ChevronLeftIcon className={`${s.featureNav__chevron} ${s.featureNav__chevronNext}`} width={20} height={20} />
              </Link>
            </div>
          </div>
        </MainColumn>
      </RevealSection>
    </nav>
  );
}
