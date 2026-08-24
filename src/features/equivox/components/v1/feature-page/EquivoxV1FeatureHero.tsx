'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronLeftIcon } from '@/common/icons';
import { RevealSection, revealSlide } from '@/common/reveal';
import { equivoxV1FeaturePath, getEquivoxV1FeatureNeighbors, type EquivoxV1FeatureSlug } from '@/features/equivox/lib/equivoxV1Features';
import { MainColumn } from '@/common/ui/MainColumn';
import s from './EquivoxV1FeaturePage.module.css';

const heroRevealStyle = { '--sr-stagger-step': '0.06s' } as CSSProperties;

export type EquivoxV1FeatureHeroProps = {
  slug: EquivoxV1FeatureSlug;
  title: string;
  intro: [string, ...string[]];
  featureNav?: boolean;
};

function HeroIntroParagraphs({ paragraphs }: { paragraphs: string[] }) {
  return paragraphs.map((text, i) => (
    <p key={i} className={`${s.featurePage__description} reveal-slide`} style={revealSlide('up', 2 + i)}>
      {text}
    </p>
  ));
}

export default function EquivoxV1FeatureHero({ slug, title, intro, featureNav = true }: EquivoxV1FeatureHeroProps) {
  const tFeatures = useTranslations('EquivoxV1.features');
  const tCommon = useTranslations('Common');
  const neighbors = featureNav ? getEquivoxV1FeatureNeighbors(slug) : null;

  return (
    <section id='hero' className={s.featurePage__hero} aria-labelledby={`equivox-v1-feature-${slug}-title`}>
      <RevealSection threshold={0} style={heroRevealStyle}>
        <MainColumn>
          <div className={`${s.featurePage__heroBar} reveal-slide`} style={revealSlide('up', 0)}>
            <Link href='/equivox/v1' className={s.featurePage__backLink}>
              <ChevronLeftIcon className={s.featurePage__backChevron} width={14} height={14} gradient />
              <span className={s.featurePage__backLabel}>{tCommon('backToEquivox')}</span>
            </Link>
            {neighbors ? (
              <nav className={s.featurePage__heroFeatureNav} aria-label={tCommon('featureNavHeaderAriaLabel')}>
                <Link href={equivoxV1FeaturePath(neighbors.prev)} className={s.featurePage__heroNavLink}>
                  <ChevronLeftIcon className={s.featurePage__backChevron} width={14} height={14} gradient />
                  <span className={s.featurePage__backLabel}>
                    {tCommon('previous', { title: tFeatures(`${neighbors.prev}.title`) })}
                  </span>
                </Link>
                <span className={s.featurePage__heroNavSep} aria-hidden>
                  |
                </span>
                <Link href={equivoxV1FeaturePath(neighbors.next)} className={s.featurePage__heroNavLink}>
                  <span className={s.featurePage__backLabel}>
                    {tCommon('next', { title: tFeatures(`${neighbors.next}.title`) })}
                  </span>
                  <ChevronLeftIcon className={`${s.featurePage__backChevron} ${s.featurePage__heroNavChevronNext}`} width={14} height={14} gradient />
                </Link>
              </nav>
            ) : null}
          </div>
          <h1 id={`equivox-v1-feature-${slug}-title`} className={`${s.featurePage__title} reveal-slide`} style={revealSlide('up', 1)}>
            {title}
          </h1>
          <HeroIntroParagraphs paragraphs={intro} />
        </MainColumn>
      </RevealSection>
    </section>
  );
}
