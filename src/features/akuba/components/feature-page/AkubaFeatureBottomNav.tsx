'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronLeftIcon } from '@/common/icons';
import { RevealSection, revealSlide } from '@/common/reveal';
import { akubaFeaturePath, getAkubaFeatureNeighbors, type AkubaFeatureSlug } from '@/features/akuba/lib/akubaFeatures';
import { MainColumn } from '@/common/ui/MainColumn';
import s from './AkubaFeaturePage.module.css';

const bottomNavRevealStyle = { '--sr-stagger-step': '0.08s' } as CSSProperties;

export type AkubaFeatureBottomNavProps = {
  slug: AkubaFeatureSlug;
  featureNav?: boolean;
  marginTopPx?: number;
};

export default function AkubaFeatureBottomNav({ slug, featureNav = true, marginTopPx }: AkubaFeatureBottomNavProps) {
  const tFeatures = useTranslations('Akuba.features');
  const tCommon = useTranslations('Common');
  const neighbors = featureNav ? getAkubaFeatureNeighbors(slug) : null;

  if (!neighbors) return null;

  return (
    <nav
      className={s.featureNav}
      style={marginTopPx != null ? { marginTop: marginTopPx } : undefined}
      aria-label={tCommon('akubaFeatureNavFooterAriaLabel')}>
      <RevealSection threshold={0} style={bottomNavRevealStyle}>
        <MainColumn>
          <div className={s.featureNav__row}>
            <div className={`${s.featureNav__sideStart} reveal-slide`} style={revealSlide('up', 0)}>
              <Link href={akubaFeaturePath(neighbors.prev)} className={s.featureNav__link}>
                <ChevronLeftIcon className={s.featureNav__chevron} width={20} height={20} />
                <span>{tCommon('previous', { title: tFeatures(`${neighbors.prev}.title`) })}</span>
              </Link>
            </div>
            <div className={`${s.featureNav__sideEnd} reveal-slide`} style={revealSlide('up', 1)}>
              <Link href={akubaFeaturePath(neighbors.next)} className={s.featureNav__link}>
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
