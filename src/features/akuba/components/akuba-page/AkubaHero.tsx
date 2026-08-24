'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { RevealSection, revealSlide } from '@/common/reveal';
import { MainColumn } from '@/common/ui/MainColumn';
import { PageBreadcrumb } from '@/common/ui/PageBreadcrumb';
import breadcrumbStyles from '@/common/ui/PageBreadcrumb.module.css';
import { ExternalLinkIcon } from '@/common/icons';
import { AKUBA_LIVE_URL, liveUrlHostname } from '@/config/projectLiveUrls';
import styles from './AkubaHero.module.css';

const introRevealStyle = { '--sr-stagger-step': '0.04s' } as CSSProperties;

export default function AkubaHero() {
  const t = useTranslations('Akuba.Hero');
  const tCommon = useTranslations('Common');

  return (
    <section id='hero' className={styles.hero} aria-labelledby='akuba-landing-title'>
      <RevealSection threshold={0} style={introRevealStyle}>
        <MainColumn>
          <div className={styles.introGrid}>
            <PageBreadcrumb
              items={[{ label: t('breadcrumbProjects'), href: '/projects' }, { label: t('breadcrumbAkuba') }]}
              className={`${breadcrumbStyles.revealFromRight} reveal-slide`}
            />

            <h1 id='akuba-landing-title' className={`${styles.title} reveal-slide`} style={revealSlide('left', 1)}>
              {t('title')}
            </h1>

            <div className={styles.introBody}>
              <p className={`${styles.role} reveal-slide`} style={revealSlide('left', 2)}>
                {t('role')}
              </p>

              <p className={`${styles.description} reveal-slide`} style={revealSlide('left', 3)}>
                {t('description')}
              </p>

              <a
                href={AKUBA_LIVE_URL}
                target='_blank'
                rel='noopener noreferrer'
                className={`${styles.liveProductLink} reveal-slide`}
                style={revealSlide('left', 4)}
                aria-label={tCommon('liveProductAriaLabel', { host: liveUrlHostname(AKUBA_LIVE_URL) })}>
                <span className={styles.liveProductLinkLabel}>{t('liveProductLink')}</span>
                <ExternalLinkIcon width={14} height={14} className={styles.liveProductLinkIcon} aria-hidden />
              </a>
            </div>
          </div>
        </MainColumn>
      </RevealSection>
    </section>
  );
}
