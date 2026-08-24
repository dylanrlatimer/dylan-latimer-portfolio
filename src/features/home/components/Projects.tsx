'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { MainColumn } from '@/common/ui/MainColumn';
import { RevealSection, revealSlide } from '@/common/reveal';
import { PORTFOLIO_PROJECTS } from '@/features/projects/lib/projects';
import ProjectCard from '@/features/projects/components/ProjectCard';
import styles from './Projects.module.css';

const headerRevealStyle = { '--sr-stagger-step': '0.08s' } as CSSProperties;
const gridRevealStyle = { '--sr-stagger-step': '0.12s' } as CSSProperties;

export default function Projects() {
  const t = useTranslations('HomePage.Projects');

  return (
    <section id='projects' className={styles.section} aria-labelledby='home-projects-heading'>
      <MainColumn>
        <RevealSection className={styles.header} threshold={0} style={headerRevealStyle}>
          <h2
            id='home-projects-heading'
            className='reveal-slide mb-4'
            style={{ ...revealSlide('left', 0), fontFamily: 'var(--v2-font-display)', fontSize: 'var(--v2-fs-h2)', fontWeight: 800, letterSpacing: 'var(--v2-tracking-h2)', lineHeight: 'var(--v2-lh-h2)', color: 'var(--v2-text-primary)', fontVariationSettings: '"wdth" 100', margin: 0, marginBottom: 16 }}>
            {t('heading')}
          </h2>
          <p
            className='reveal-slide max-w-2xl'
            style={{ ...revealSlide('left', 1), fontFamily: 'var(--v2-font-mono)', fontSize: 'var(--v2-fs-body)', lineHeight: 'var(--v2-lh-body)', color: 'var(--v2-text-secondary)' }}>
            {t('description')}
          </p>
        </RevealSection>

        <RevealSection threshold={0.08} style={gridRevealStyle}>
          <ul className={styles.grid}>
            {PORTFOLIO_PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} revealIndex={i} revealDirection={i % 2 === 0 ? 'left' : 'right'} />
            ))}
          </ul>
        </RevealSection>
      </MainColumn>
    </section>
  );
}
