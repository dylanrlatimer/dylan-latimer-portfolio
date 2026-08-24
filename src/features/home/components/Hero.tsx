'use client';

import type { CSSProperties } from 'react';
import { useLayoutEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import type { AppLocale } from '@/i18n/locales';
import { useScrollToSection } from '@/features/home/hooks/useScrollToSection';
import { RevealSection, revealSlide } from '@/common/reveal';
import { RightArrow } from '@/common/icons';
import styles from './Hero.module.css';

const GITHUB_HREF = 'https://github.com/dylanrlatimer';
const LINKEDIN_HREF = 'https://www.linkedin.com/in/dylan-latimer-5806b82a5/';
const RESUME_HREF_BY_LOCALE: Record<AppLocale, string> = {
  en: '/resume/dylan-latimer-resume-english.pdf',
  fr: '/resume/dylan-latimer-resume-french.pdf',
};

const HERO_BRANDING_SHAPES = [
  { src: '/images/branding-shape-1.svg', className: styles.hero__brandingShape_1 },
  { src: '/images/branding-shape-2.svg', className: styles.hero__brandingShape_2 },
  { src: '/images/branding-shape-3.svg', className: styles.hero__brandingShape_3 },
  { src: '/images/branding-shape-4.svg', className: styles.hero__brandingShape_4 },
] as const;

function readNavHeightPx(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--v2-nav-height').trim();
  const parsed = parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 65;
}

function readHeroViewportMinHeightPx(): number {
  const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const navHeight = readNavHeightPx();
  return Math.max(32 * remPx, window.innerHeight) - navHeight;
}

export default function Hero() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('HomePage.Hero');
  const tCommon = useTranslations('Common.social');
  const scrollToSection = useScrollToSection();
  const resumeHref = RESUME_HREF_BY_LOCALE[locale];
  const [viewportMinHeightPx, setViewportMinHeightPx] = useState<number | null>(null);

  useLayoutEffect(() => {
    setViewportMinHeightPx(readHeroViewportMinHeightPx());
  }, []);

  const heroViewportStyle = {
    ...(viewportMinHeightPx != null ? { minHeight: viewportMinHeightPx } : {}),
  } as CSSProperties;

  return (
    <section id='hero' className={styles.hero} style={heroViewportStyle} aria-labelledby='hero-title'>
      {/* Background photo — gradient and B&W treatment baked into hero.webp */}
      <div className={styles.hero__bg} aria-hidden />

      <div className={styles.hero__branding} aria-hidden>
        <div className={styles.hero__brandingInner}>
          {HERO_BRANDING_SHAPES.map((shape) => (
            <div key={shape.src} className={`${styles.hero__brandingShape} ${shape.className}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shape.src} alt='' width={230} height={230} />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className={styles.hero__inner}>
        <RevealSection className={styles.hero__content} threshold={0}>
          <p className={`reveal-slide ${styles.hero__eyebrow}`} style={revealSlide('left', 0)}>
            {t('eyebrow')}
          </p>

          <h1 id='hero-title' className={`reveal-slide ${styles.hero__heading}`} style={revealSlide('left', 1)}>
            Dylan
            <br />
            Latime<span className={styles.hero__r}>r</span>
            <span className={styles.hero__period}>.</span>
          </h1>

          <p className={`reveal-slide ${styles.hero__description}`} style={revealSlide('left', 2)}>
            {t('description')}
          </p>

          <div className={`reveal-slide ${styles.hero__actions}`} style={revealSlide('left', 3)}>
            <button type='button' className={styles.hero__cta} onClick={() => scrollToSection('contact')} aria-label={t('workWithMeAriaLabel')}>
              {t('workWithMe')}
              <RightArrow width={14} height={14} aria-hidden />
            </button>

            <a href={resumeHref} target='_blank' rel='noopener noreferrer' className={styles.hero__resumeBtn} aria-label={t('resumeAriaLabel')}>
              {t('resume')}
            </a>
          </div>

          <div className={`reveal-slide ${styles.hero__socials}`} style={revealSlide('left', 4)}>
            <a href={GITHUB_HREF} target='_blank' rel='noopener noreferrer' className={styles.hero__socialLink} aria-label={tCommon('githubAriaLabel')}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src='/images/icon-github.svg' width={16} height={16} alt='' aria-hidden />
              {tCommon('github')}
            </a>
            <a href={LINKEDIN_HREF} target='_blank' rel='noopener noreferrer' className={styles.hero__socialLink} aria-label={tCommon('linkedinAriaLabel')}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src='/images/icon-linkedin.svg' width={16} height={16} alt='' aria-hidden />
              {tCommon('linkedin')}
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
