'use client';

import { useTranslations } from 'next-intl';
import { MainColumn } from '@/common/ui/MainColumn';
import { RevealSection } from '@/common/reveal';
import TechStackCarousel from './TechStackCarousel';
import GitHubContributions from './GitHubContributions';

export default function Stack() {
  const t = useTranslations('HomePage.Stack');

  return (
    <div id='hero-stack' aria-label={t('ariaLabel')} className='scroll-mt-8' data-scroll-block='center'>
      <section aria-labelledby='tech-stack-heading' className='relative'>
        <RevealSection threshold={0}>
          <MainColumn className='relative'>
            <TechStackCarousel />
          </MainColumn>
        </RevealSection>
      </section>
      <section aria-labelledby='github-activity-heading' className='relative'>
        <RevealSection threshold={0}>
          <MainColumn className='relative'>
            <GitHubContributions />
          </MainColumn>
        </RevealSection>
      </section>
    </div>
  );
}
