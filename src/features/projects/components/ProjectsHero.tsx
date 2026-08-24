'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { RevealSection, revealSlide } from '@/common/reveal';
import { MainColumn } from '@/common/ui/MainColumn';
import { PageBreadcrumb } from '@/common/ui/PageBreadcrumb';
import breadcrumbStyles from '@/common/ui/PageBreadcrumb.module.css';
import styles from './ProjectsHero.module.css';

const introRevealStyle = { '--sr-stagger-step': '0.04s' } as CSSProperties;

export default function ProjectsHero() {
  const t = useTranslations('ProjectsPage.Hero');
  const tCommon = useTranslations('Common');

  return (
    <section className={styles.hero} aria-labelledby='projects-title'>
      <RevealSection threshold={0} style={introRevealStyle}>
        <MainColumn>
          <div className={styles.introGrid}>
            <PageBreadcrumb
              items={[{ label: tCommon('portfolio'), href: '/' }, { label: tCommon('projects') }]}
              className={`${breadcrumbStyles.revealFromRight} reveal-slide`}
            />

            <h1 id='projects-title' className={`${styles.title} reveal-slide`} style={revealSlide('left', 1)}>
              {t('title')}
            </h1>

            <div className={styles.introBody}>
              <p className={`${styles.description} reveal-slide`} style={revealSlide('left', 2)}>
                {t('description')}
              </p>
            </div>
          </div>
        </MainColumn>
      </RevealSection>
    </section>
  );
}
