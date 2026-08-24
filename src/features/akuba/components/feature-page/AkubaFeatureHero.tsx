'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronLeftIcon } from '@/common/icons';
import { RevealSection, revealSlide } from '@/common/reveal';
import { akubaFeaturePath, getAkubaFeatureNeighbors, type AkubaFeatureSlug } from '@/features/akuba/lib/akubaFeatures';
import { MainColumn } from '@/common/ui/MainColumn';
import s from './AkubaFeaturePage.module.css';

const heroRevealStyle = { '--sr-stagger-step': '0.06s' } as CSSProperties;

export type AkubaFeatureHeroProps = {
  slug: AkubaFeatureSlug;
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

export default function AkubaFeatureHero({ slug, title, intro, featureNav = true }: AkubaFeatureHeroProps) {
  const tFeatures = useTranslations('Akuba.features');
  const tCommon = useTranslations('Common');
  const neighbors = featureNav ? getAkubaFeatureNeighbors(slug) : null;

  return (
    <section id='hero' className={s.featurePage__hero} aria-labelledby={`akuba-feature-${slug}-title`}>
      <RevealSection threshold={0} style={heroRevealStyle}>
        <MainColumn>
          <div className={`${s.featurePage__heroBar} reveal-slide`} style={revealSlide('up', 0)}>
            <Link href='/akuba' className={s.featurePage__backLink}>
              <ChevronLeftIcon className={s.featurePage__backChevron} width={14} height={14} gradient />
              <span className={s.featurePage__backLabel}>{tCommon('backToAkuba')}</span>
            </Link>
            {neighbors ? (
              <nav className={s.featurePage__heroFeatureNav} aria-label={tCommon('akubaFeatureNavHeaderAriaLabel')}>
                <Link href={akubaFeaturePath(neighbors.prev)} className={s.featurePage__heroNavLink}>
                  <ChevronLeftIcon className={s.featurePage__backChevron} width={14} height={14} gradient />
                  <span className={s.featurePage__backLabel}>
                    {tCommon('previous', { title: tFeatures(`${neighbors.prev}.title`) })}
                  </span>
                </Link>
                <span className={s.featurePage__heroNavSep} aria-hidden>
                  |
                </span>
                <Link href={akubaFeaturePath(neighbors.next)} className={s.featurePage__heroNavLink}>
                  <span className={s.featurePage__backLabel}>
                    {tCommon('next', { title: tFeatures(`${neighbors.next}.title`) })}
                  </span>
                  <ChevronLeftIcon className={`${s.featurePage__backChevron} ${s.featurePage__heroNavChevronNext}`} width={14} height={14} gradient />
                </Link>
              </nav>
            ) : null}
          </div>
          <h1 id={`akuba-feature-${slug}-title`} className={`${s.featurePage__title} reveal-slide`} style={revealSlide('up', 1)}>
            {title}
          </h1>
          <HeroIntroParagraphs paragraphs={intro} />
        </MainColumn>
      </RevealSection>
    </section>
  );
}
