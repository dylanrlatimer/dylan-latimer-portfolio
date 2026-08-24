'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { RevealSection, revealSlide } from '@/common/reveal';
import { MainColumn } from '@/common/ui/MainColumn';
import { EQUIVOX_V1_FEATURE_SLUGS } from '@/features/equivox/lib/equivoxV1Features';
import EquivoxV1SystemIndexRow from './EquivoxV1SystemIndexRow';
import styles from './EquivoxV1FeaturesSection.module.css';

const indexHeaderRevealStyle = { '--sr-stagger-step': '0.08s' } as CSSProperties;

export default function EquivoxV1FeaturesSection() {
  const t = useTranslations('EquivoxV1.FeaturesSection');
  const systemCount = String(EQUIVOX_V1_FEATURE_SLUGS.length).padStart(2, '0');

  return (
    <section className={styles.section} aria-labelledby='equivox-v1-major-systems'>
      <MainColumn>
        <RevealSection threshold={0.1} style={indexHeaderRevealStyle}>
          <header className={styles.header}>
            <div className={styles.headerMeta}>
              <p className={`${styles.label} reveal-slide`} style={revealSlide('left', 0)}>
                {t('systemIndexLabel')}
              </p>
              <p className={`${styles.count} reveal-slide`} style={revealSlide('right', 1)}>
                {t('systemsCount', { count: systemCount })}
              </p>
            </div>
            <h2 id='equivox-v1-major-systems' className={`${styles.heading} reveal-slide`} style={revealSlide('left', 2)}>
              {t('heading')}
            </h2>
          </header>

          <ul className={styles.list}>
            {EQUIVOX_V1_FEATURE_SLUGS.map((slug, i) => (
              <EquivoxV1SystemIndexRow key={slug} slug={slug} index={i} revealIndex={i + 3} />
            ))}
          </ul>
        </RevealSection>
      </MainColumn>
    </section>
  );
}
