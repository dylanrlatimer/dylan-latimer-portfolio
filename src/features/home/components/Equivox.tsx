'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import ProposalsTeaserCardMini from '@/card-kit/cards/equivox/ProposalsTeaser/ProposalsTeaserCardMini';
import DiscussionsTeaserCardMini from '@/card-kit/cards/equivox/DiscussionsTeaser/DiscussionsTeaserCardMini';
import MarketDataTeaserCardMini from '@/card-kit/cards/equivox/MarketDataTeaser/MarketDataTeaserCardMini';
import HoldingsTeaserCardMini from '@/card-kit/cards/equivox/HoldingsTeaser/HoldingsTeaserCardMini';
import { cn } from '@/utils/cn';
import { MainColumn } from '@/common/ui/MainColumn';
import { RevealSection, revealSlide } from '@/common/reveal';
import styles from './Equivox.module.css';
import { useScrollToSection } from '../hooks/useScrollToSection';

const headerRevealStyle = { '--sr-stagger-step': '0.08s' } as CSSProperties;
const rowRevealStyle = { '--sr-stagger-step': '0.4s' } as CSSProperties;
const buttonsRevealStyle = { '--sr-stagger-step': '0.1s' } as CSSProperties;

const rowGridClass = cn('grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 lg:items-center', styles.featureRow);
const featureImageBaseClass = cn('order-2 border border-(--v2-border) bg-(--v2-bg-elevated) lg:order-0 reveal-slide', styles.featureFrame);
const featureTextBaseClass = 'order-1 flex flex-col gap-4 lg:order-0 reveal-slide';

type FeatureKey = 'proposals' | 'research' | 'discussions' | 'holdings';

function FeatureBullets({ featureKey }: { featureKey: FeatureKey }) {
  const t = useTranslations(`HomePage.Equivox.features.${featureKey}`);
  const bullets = t.raw('bullets') as string[];

  return (
    <ul className={styles.featureList}>
      {bullets.map((bullet) => (
        <li key={bullet}>{bullet}</li>
      ))}
    </ul>
  );
}

export default function Equivox() {
  const t = useTranslations('HomePage.Equivox');
  const scrollToSection = useScrollToSection();

  return (
    <section id='equivox' className='relative bg-transparent py-8 md:py-24' aria-labelledby='equivox-heading'>
      <MainColumn>
        <div className='relative z-10 flex flex-col gap-16 pt-4 md:pt-0'>
          <RevealSection className='mr-auto max-w-3xl' style={headerRevealStyle} threshold={0}>
            <p className={`reveal-slide mb-4 ${styles.sectionEyebrow}`} style={revealSlide('left', 0)}>
              {t('eyebrow')}
            </p>
            <h2 id='equivox-heading' className={`reveal-slide m-0 mb-5 ${styles.sectionHeading}`} style={revealSlide('left', 1)}>
              {t('title')}
            </h2>
            <p className={`reveal-slide mb-4 ${styles.sectionTagline}`} style={revealSlide('left', 2)}>
              {t('tagline')}
            </p>
            <p className={`reveal-slide ${styles.sectionBody}`} style={revealSlide('left', 3)}>
              {t('intro')}
            </p>
          </RevealSection>

          <div className={cn('flex flex-col gap-16 md:gap-32', styles.featureRows)}>
            <p className='sr-only'>{t('previewsSrOnly')}</p>
            <RevealSection animateInDescendants className={rowGridClass} style={rowRevealStyle} threshold={0}>
              <div className={featureImageBaseClass} style={revealSlide('left', 0)} inert>
                <ProposalsTeaserCardMini />
              </div>
              <div className={featureTextBaseClass} style={revealSlide('right', 1)}>
                <h3 className={styles.featureTitle}>{t('features.proposals.title')}</h3>
                <p className={styles.featureDescription}>{t('features.proposals.description')}</p>
                <FeatureBullets featureKey='proposals' />
              </div>
            </RevealSection>

            <RevealSection animateInDescendants className={rowGridClass} style={rowRevealStyle} threshold={0}>
              <div className={featureTextBaseClass} style={revealSlide('left', 0)}>
                <h3 className={styles.featureTitle}>{t('features.research.title')}</h3>
                <p className={styles.featureDescription}>{t('features.research.description')}</p>
                <FeatureBullets featureKey='research' />
              </div>
              <div className={featureImageBaseClass} style={revealSlide('right', 1)} inert>
                <MarketDataTeaserCardMini />
              </div>
            </RevealSection>

            <RevealSection animateInDescendants className={rowGridClass} style={rowRevealStyle} threshold={0}>
              <div className={featureImageBaseClass} style={revealSlide('left', 0)} inert>
                <DiscussionsTeaserCardMini />
              </div>
              <div className={featureTextBaseClass} style={revealSlide('right', 1)}>
                <h3 className={styles.featureTitle}>{t('features.discussions.title')}</h3>
                <p className={styles.featureDescription}>{t('features.discussions.description')}</p>
                <FeatureBullets featureKey='discussions' />
              </div>
            </RevealSection>

            <RevealSection animateInDescendants className={rowGridClass} style={rowRevealStyle} threshold={0}>
              <div className={featureTextBaseClass} style={revealSlide('left', 0)}>
                <h3 className={styles.featureTitle}>{t('features.holdings.title')}</h3>
                <p className={styles.featureDescription}>{t('features.holdings.description')}</p>
                <FeatureBullets featureKey='holdings' />
              </div>
              <div className={featureImageBaseClass} style={revealSlide('right', 1)} inert>
                <HoldingsTeaserCardMini />
              </div>
            </RevealSection>
          </div>

          <RevealSection className='mt-4 flex flex-wrap justify-center gap-4 max-md:flex-col max-md:items-center' style={buttonsRevealStyle} threshold={0}>
            <div className='reveal-slide flex justify-center max-md:w-full max-md:max-w-75' style={revealSlide('up', 0)}>
              <button
                type='button'
                className={cn(styles.ctaBtn, styles.ctaBtn_primary, 'max-md:w-full max-md:max-w-75')}
                onClick={() => scrollToSection('contact')}>
                {t('discussProject')}
              </button>
            </div>
            <div className='reveal-slide flex justify-center max-md:w-full max-md:max-w-75' style={revealSlide('up', 1)}>
              <Link href='/equivox/v1' className={cn(styles.ctaBtn, styles.ctaBtn_secondary, 'max-md:w-full max-md:max-w-75')}>
                {t('moreAbout')}
              </Link>
            </div>
          </RevealSection>
        </div>
      </MainColumn>
    </section>
  );
}
